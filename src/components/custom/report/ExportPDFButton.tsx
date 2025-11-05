"use client";

import { Download } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface ExportPDFButtonProps {
  reportTitle: string;
}

export default function ExportPDFButton({ reportTitle }: ExportPDFButtonProps) {
  const handleExportPDF = async () => {
    try {
      // Find the VisualBoard container
      const visualBoardContainer = document.querySelector(
        '[data-export-target="visual-board"]'
      ) as HTMLElement;

      if (!visualBoardContainer) {
        console.error("Visual board container not found");
        alert("Could not find the report content to export.");
        return;
      }

      // Show loading state (optional - you can add a loading spinner)
      const button = document.querySelector(
        "[data-export-button]"
      ) as HTMLButtonElement;
      const originalText = button?.textContent;
      if (button) {
        button.disabled = true;
        button.textContent = "Exporting...";
      }

      // Temporarily inline broad computed styles so layout is preserved even if stylesheets are removed in clone
      const cleanupInline = (() => {
        const originalCssText = new Map<HTMLElement, string>();
        const propsToCopy = [
          // Layout
          "display",
          "position",
          "inset",
          "top",
          "right",
          "bottom",
          "left",
          "boxSizing",
          "overflow",
          "overflowX",
          "overflowY",
          "padding",
          "paddingTop",
          "paddingRight",
          "paddingBottom",
          "paddingLeft",
          "margin",
          "marginTop",
          "marginRight",
          "marginBottom",
          "marginLeft",
          "border",
          "borderWidth",
          "borderStyle",
          "borderColor",
          "borderTopWidth",
          "borderRightWidth",
          "borderBottomWidth",
          "borderLeftWidth",
          "borderTopStyle",
          "borderRightStyle",
          "borderBottomStyle",
          "borderLeftStyle",
          "borderTopColor",
          "borderRightColor",
          "borderBottomColor",
          "borderLeftColor",
          // Flex/Grid
          "flex",
          "flexDirection",
          "flexWrap",
          "justifyContent",
          "alignItems",
          "alignContent",
          "gap",
          "rowGap",
          "columnGap",
          "gridTemplateColumns",
          "gridTemplateRows",
          "gridAutoFlow",
          // Typography
          "font",
          "fontFamily",
          "fontSize",
          "fontWeight",
          "lineHeight",
          "letterSpacing",
          "textAlign",
          "whiteSpace",
          // Colors/shadows
          "color",
          "backgroundColor",
          "outlineColor",
          "textDecorationColor",
          "fill",
          "stroke",
          "boxShadow",
          // Transforms
          "transform",
          "transformOrigin",
        ] as const;

        const all = visualBoardContainer.querySelectorAll<HTMLElement>("*");
        // include root as well
        const elements: HTMLElement[] = [
          visualBoardContainer,
          ...Array.from(all),
        ];
        elements.forEach((el) => {
          originalCssText.set(el, el.getAttribute("style") || "");
          const cs = getComputedStyle(el);
          // Set explicit width/height from bounding box to avoid collapse
          try {
            const rect = el.getBoundingClientRect();
            if (rect.width > 0) el.style.width = `${rect.width}px`;
            if (rect.height > 0) el.style.height = `${rect.height}px`;
          } catch {}

          propsToCopy.forEach((prop) => {
            const value = (cs as any)[prop] as string | undefined;
            if (value && typeof value === "string") {
              try {
                (el.style as any)[prop] = value;
              } catch {}
            }
          });
          // Disable transitions/animations for capture stability
          el.style.transition = "none";
          el.style.animation = "none";
        });

        // Return cleanup function
        return () => {
          elements.forEach((el) => {
            const css = originalCssText.get(el) || "";
            if (css) {
              el.setAttribute("style", css);
            } else {
              el.removeAttribute("style");
            }
          });
        };
      })();

      // Helper: capture a specific element as canvas with sanitization
      const captureElement = async (element: HTMLElement) => {
        element.scrollIntoView({ block: "center" });
        await new Promise((r) => setTimeout(r, 100));
        return await html2canvas(element, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: "#ffffff",
          width: element.scrollWidth,
          height: element.scrollHeight,
          windowWidth: element.scrollWidth,
          windowHeight: element.scrollHeight,
          foreignObjectRendering: false,
          allowTaint: false,
          onclone: (clonedDoc) => {
            try {
              const styleTags = Array.from(clonedDoc.querySelectorAll("style"));
              styleTags.forEach((s) => s.remove());
              const linkTags = Array.from(
                clonedDoc.querySelectorAll('link[rel="stylesheet"]')
              );
              linkTags.forEach((l) => l.remove());

              const hasUnsupported = (value: string | null) =>
                !!value && (value.includes("oklch(") || value.includes("lab("));
              const colorLikeAttributes = [
                "fill",
                "stroke",
                "stop-color",
                "color",
                "background",
                "background-color",
                "border-color",
                "outline-color",
                "text-decoration-color",
              ];
              const allEls = clonedDoc.querySelectorAll<HTMLElement>("*");
              allEls.forEach((el) => {
                const styleAttr = el.getAttribute("style");
                if (hasUnsupported(styleAttr)) {
                  el.removeAttribute("style");
                }
                colorLikeAttributes.forEach((attr) => {
                  const v = el.getAttribute(attr);
                  if (hasUnsupported(v)) {
                    try {
                      const cs = clonedDoc.defaultView?.getComputedStyle(el);
                      if (cs) {
                        const map: Record<string, string> = {
                          color: "color",
                          background: "backgroundColor",
                          "background-color": "backgroundColor",
                          "border-color": "borderColor",
                          "outline-color": "outlineColor",
                          "text-decoration-color": "textDecorationColor",
                        };
                        const prop = map[attr] || "color";
                        const computed = (cs as any)[prop] as
                          | string
                          | undefined;
                        if (computed) {
                          el.setAttribute(attr, computed);
                        } else {
                          el.removeAttribute(attr);
                        }
                      }
                    } catch {
                      el.removeAttribute(attr);
                    }
                  }
                });
              });
            } catch {}
          },
        });
      };

      // Determine targets: individual pages if present, otherwise the whole board
      const pageNodes = Array.from(
        document.querySelectorAll<HTMLElement>('[data-export-page="true"]')
      );
      const targets = pageNodes.length > 0 ? pageNodes : [visualBoardContainer];

      // Create PDF and append each target as a page
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });
      for (let i = 0; i < targets.length; i++) {
        const target = targets[i];
        const canvas = await captureElement(target);
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;
        const pdfWidth = 210;
        const pdfHeight = 297;
        const ratio = pdfWidth / imgWidth;
        const renderHeight = imgHeight * ratio;
        if (i > 0) pdf.addPage();
        const imgData = canvas.toDataURL("image/png");
        const drawHeight = Math.min(renderHeight, pdfHeight);
        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, drawHeight);
      }

      // Restore original inline styles
      try {
        cleanupInline();
      } catch {}

      // Generate filename
      const fileName = `${reportTitle || "Report"}_${
        new Date().toISOString().split("T")[0]
      }.pdf`;

      // Save the PDF
      pdf.save(fileName);

      // Reset button state
      if (button) {
        button.disabled = false;
        if (originalText) button.textContent = originalText;
      }
    } catch (error) {
      console.error("Error exporting PDF:", error);
      alert("Failed to export PDF. Please try again.");
      const button = document.querySelector(
        "[data-export-button]"
      ) as HTMLButtonElement;
      if (button) {
        button.disabled = false;
      }
    }
  };

  return (
    <button
      data-export-button
      onClick={handleExportPDF}
      className="px-6 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <Download size={18} />
      Export as PDF
    </button>
  );
}
