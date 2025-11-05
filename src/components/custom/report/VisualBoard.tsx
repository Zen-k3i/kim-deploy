"use client";

import { useRef, useState, useEffect } from "react";
import React from "react";
import { ReportData, Page } from "@/types/chart";
import { Visual } from "@/types/visual";
import { useVisualBoard } from "@/contexts/VisualBoardContext";
import { GridStackAPI } from "../gridstack/GridStackContainer";
import { GridStackNode } from "gridstack";
import { toast } from "sonner";
import { toastConfig } from "@/components/toast/toastConfig";
import { DeleteConfirmDialog } from "@/components/ui/delete-confirm-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

// Import components
import { ReportPage } from "./components/ReportPage";
import { MarkdownEditor } from "./components/MarkdownEditor";
import { chartTypeMapping } from "./utils/visualUtils";

interface VisualBoardProps {
  reportData: ReportData;
}

export default function VisualBoard({ reportData }: VisualBoardProps) {
  const [currentData, setCurrentData] = useState<ReportData>(() => ({
    ...reportData,
    pages: reportData.pages.map((page, index) => ({
      ...page,
      page_name: `Page ${index + 1}`,
    })),
  }));
  const {
    allVisuals,
    boardVisuals,
    setReportId,
    setAllVisuals,
    setBoardVisuals,
    addVisualToBoard,
    removeVisualFromBoard,
  } = useVisualBoard();
  const [showEditor, setShowEditor] = useState(false);
  const [editingVisualId, setEditingVisualId] = useState<string | null>(null);
  const [editorContent, setEditorContent] = useState("");
  const [editorTitle, setEditorTitle] = useState("");
  const [editorDescription, setEditorDescription] = useState("");
  const [showDeletePageDialog, setShowDeletePageDialog] = useState(false);
  const [pageToDelete, setPageToDelete] = useState<number | null>(null);
  const [showLastPageErrorDialog, setShowLastPageErrorDialog] = useState(false);
  const gridRefs = useRef<Map<number, GridStackAPI>>(new Map());
  const isInitialLoad = useRef(true);
  const hasSavedInitialLayout = useRef(false);

  // Local storage helpers for layout persistence
  const getLayoutStorageKey = (reportId?: string) =>
    `report-layout:${reportId || "unknown"}`;
  const loadSavedLayout = (
    reportId?: string
  ): Record<string, { x: number; y: number; w: number; h: number }> | null => {
    try {
      const raw = localStorage.getItem(getLayoutStorageKey(reportId));
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  };
  const saveLayout = (
    reportId: string | undefined,
    layout: Array<{ id: string; x: number; y: number; w: number; h: number }>
  ) => {
    try {
      const map: Record<
        string,
        { x: number; y: number; w: number; h: number }
      > = {};
      layout.forEach((l) => {
        map[l.id] = { x: l.x, y: l.y, w: l.w, h: l.h };
      });
      localStorage.setItem(getLayoutStorageKey(reportId), JSON.stringify(map));
    } catch {}
  };

  // Handle adding a new page
  const handleAddPage = () => {
    const newPageNumber = currentData.pages.length + 1;
    const newPage: Page = {
      page_id: `page-${Date.now()}`,
      page_name: `Page ${newPageNumber}`,
      page_number: newPageNumber,
      visuals: [],
    };

    const updatedData: ReportData = {
      ...currentData,
      pages: [...currentData.pages, newPage],
    };

    setCurrentData(updatedData);
  };

  // Handle updating page title
  const handleUpdatePageTitle = (pageIndex: number, newTitle: string) => {
    const updatedPages = currentData.pages.map((page, index) => {
      if (index === pageIndex) {
        return {
          ...page,
          page_name: newTitle,
        };
      }
      return page;
    });

    const updatedData: ReportData = {
      ...currentData,
      pages: updatedPages,
    };

    setCurrentData(updatedData);
    console.log("Page title updated:", { pageIndex, newTitle });
  };

  // Handle requesting to delete a page
  const handleDeletePageRequest = (pageIndexToDelete: number) => {
    // Check if it's the last page
    if (currentData.pages.length <= 1) {
      setShowLastPageErrorDialog(true);
      return;
    }

    // Show confirmation dialog
    setPageToDelete(pageIndexToDelete);
    setShowDeletePageDialog(true);
  };

  // Handle confirming page deletion
  const handleConfirmDeletePage = () => {
    if (pageToDelete === null) return;

    const pageIndexToDelete = pageToDelete;
    const pageName =
      currentData.pages[pageIndexToDelete]?.page_name ||
      `Page ${pageIndexToDelete + 1}`;

    // Update pageIndex for visuals on pages after the deleted page
    // Pages after the deleted one shift their indices down by 1
    // Also filter out visuals that belong to the deleted page
    const updatedBoardVisuals = boardVisuals
      .map((visual) => {
        const visualPageIndex =
          (visual.apiVisual?.pageIndex as number | undefined) ?? 0;

        // Remove visuals on the deleted page
        if (visualPageIndex === pageIndexToDelete) {
          return null;
        }

        // Update pageIndex for visuals on pages after the deleted one
        if (visualPageIndex > pageIndexToDelete) {
          return {
            ...visual,
            apiVisual: {
              ...visual.apiVisual,
              pageIndex: visualPageIndex - 1,
            } as Record<string, unknown>,
          };
        }

        return visual;
      })
      .filter((visual): visual is Visual => visual !== null);

    setBoardVisuals(updatedBoardVisuals);

    // Update allVisuals to sync pageIndex changes
    const updatedAllVisuals = allVisuals.map((visual) => {
      const visualPageIndex =
        (visual.apiVisual?.pageIndex as number | undefined) ?? 0;

      // Update pageIndex for visuals on pages after the deleted one
      if (visualPageIndex > pageIndexToDelete) {
        return {
          ...visual,
          apiVisual: {
            ...visual.apiVisual,
            pageIndex: visualPageIndex - 1,
          } as Record<string, unknown>,
        };
      }

      return visual;
    });

    setAllVisuals(updatedAllVisuals);

    // Remove the page from pages array
    const updatedPages = currentData.pages.filter(
      (_, index) => index !== pageIndexToDelete
    );

    // Update page numbers for remaining pages
    const pagesWithUpdatedNumbers = updatedPages.map((page, index) => ({
      ...page,
      page_number: index + 1,
      page_name: page.page_name || `Page ${index + 1}`,
    }));

    const updatedData: ReportData = {
      ...currentData,
      pages: pagesWithUpdatedNumbers,
    };

    setCurrentData(updatedData);

    // Close dialog and show success toast
    setShowDeletePageDialog(false);
    setPageToDelete(null);

    // Show success toast with custom styling
    toastConfig.success("Report page deleted", {
      description: (
        <span className="!text-gray-400 font-medium">
          "{pageName}" has been deleted successfully
        </span>
      ),
    });

    console.log("Page deleted:", { pageIndex: pageIndexToDelete });
  };

  // Initialize available visuals from reportData (but don't add to board automatically)
  // Only run when currentData changes, not when boardVisuals changes
  // This effect preserves user adjustments (drag/resize) when visuals are added/removed
  useEffect(() => {
    if (!currentData || !currentData.pages || currentData.pages.length === 0) {
      console.warn("No pages found in report data");
      return;
    }

    // Get the current boardVisuals at the time this effect runs
    // This ensures we have the latest positions from user adjustments
    const currentBoardVisuals = boardVisuals;

    // Process all pages and combine their visuals
    const allConvertedVisuals: Visual[] = [];
    currentData.pages.forEach((page, pageIndex) => {
      if (!page) {
        console.warn(`Page ${pageIndex} is missing`);
        return;
      }

      // Handle pages with no visuals - create empty array
      if (!page.visuals) {
        page.visuals = [];
      }

      // Separate visuals by type for proper positioning
      const kpiVisuals = page.visuals.filter((v) => v.chart_type === "kpi");
      const pieDonutVisuals = page.visuals.filter((v) => {
        const ct = chartTypeMapping[v.chart_type] || v.chart_type;
        return ct === "ChartPie" || ct === "ChartPieDonut";
      });
      const markdownVisuals = page.visuals.filter((v) => {
        const ct = chartTypeMapping[v.chart_type] || v.chart_type;
        return ct === "Markdown";
      });
      const tableVisuals = page.visuals.filter((v) => {
        const ct = chartTypeMapping[v.chart_type] || v.chart_type;
        return (
          ct === "Table" ||
          ct === "TableTopSupplier" ||
          ct === "TableTopInstitute"
        );
      });
      const otherCharts = page.visuals.filter((v) => {
        const ct = chartTypeMapping[v.chart_type] || v.chart_type;
        return (
          v.chart_type !== "kpi" &&
          ct !== "ChartPie" &&
          ct !== "ChartPieDonut" &&
          ct !== "Markdown" &&
          ct !== "Table" &&
          ct !== "TableTopSupplier" &&
          ct !== "TableTopInstitute"
        );
      });

      // Create a map to store layouts for each visual
      const visualLayouts = new Map<
        string,
        { x: number; y: number; w: number; h: number }
      >();

      // Step 1: Position KPIs (smaller width, no gaps)
      const kpiWidth = 3; // 3 columns per KPI (reduced from 4)
      const kpiHeight = 2; // Reduced height from 4 to 2
      kpiVisuals.forEach((apiVisual, index) => {
        const kpiRow = Math.floor(index / 4); // 4 KPIs per row (since each is 3 columns)
        const kpiCol = index % 4;
        visualLayouts.set(apiVisual.visual_id, {
          x: kpiCol * 3, // 0, 3, 6, or 9 (4 KPIs per row)
          y: kpiRow * kpiHeight, // 0, 2, 4, etc. (no gap - immediate placement)
          w: kpiWidth,
          h: kpiHeight,
        });
      });

      // Calculate total height taken by KPIs (no gaps)
      const kpiRows = Math.ceil(kpiVisuals.length / 4);
      const totalKPIHeight = kpiRows * kpiHeight;

      // Step 2: Position charts and markdowns after KPIs (no gaps - immediate placement)
      // Separate charts by type
      const lineCharts = otherCharts.filter((v) => {
        const ct = chartTypeMapping[v.chart_type] || v.chart_type;
        return ct === "ChartLineMultiple";
      });
      const barCharts = otherCharts.filter((v) => {
        const ct = chartTypeMapping[v.chart_type] || v.chart_type;
        return (
          ct === "ChartBar" ||
          ct === "ChartBarStacked" ||
          ct === "ChartBarMultipleUsage"
        );
      });
      const otherChartTypes = otherCharts.filter((v) => {
        const ct = chartTypeMapping[v.chart_type] || v.chart_type;
        return (
          ct !== "ChartLineMultiple" &&
          ct !== "ChartBar" &&
          ct !== "ChartBarStacked" &&
          ct !== "ChartBarMultipleUsage"
        );
      });

      let chartAndMarkdownY = totalKPIHeight; // Start right after KPIs (no gap)
      const chartHeight = 8; // Reduced from 7
      const markdownHeight = 6; // Reduced from 7

      // Pair line charts with markdowns side-by-side (no gaps)
      const pairs = Math.min(lineCharts.length, markdownVisuals.length);
      for (let i = 0; i < pairs; i++) {
        visualLayouts.set(lineCharts[i].visual_id, {
          x: 0,
          y: chartAndMarkdownY,
          w: 8,
          h: chartHeight,
        });
        visualLayouts.set(markdownVisuals[i].visual_id, {
          x: 8,
          y: chartAndMarkdownY,
          w: 4,
          h: markdownHeight,
        });
        // Move to next row - use max height of the pair
        chartAndMarkdownY += Math.max(chartHeight, markdownHeight);
      }

      // Remaining line charts (full width, no gaps)
      for (let i = pairs; i < lineCharts.length; i++) {
        visualLayouts.set(lineCharts[i].visual_id, {
          x: 0,
          y: chartAndMarkdownY,
          w: 6,
          h: chartHeight,
        });
        chartAndMarkdownY += chartHeight; // No gap - immediate placement
      }

      // Remaining markdowns (full width, no gaps)
      for (let i = pairs; i < markdownVisuals.length; i++) {
        visualLayouts.set(markdownVisuals[i].visual_id, {
          x: 0,
          y: chartAndMarkdownY,
          w: 6,
          h: markdownHeight,
        });
        chartAndMarkdownY += markdownHeight; // No gap - immediate placement
      }

      // Other chart types (waterfall, etc.) - full width, no gaps
      otherChartTypes.forEach((apiVisual) => {
        visualLayouts.set(apiVisual.visual_id, {
          x: 0,
          y: chartAndMarkdownY,
          w: 6,
          h: chartHeight,
        });
        chartAndMarkdownY += chartHeight; // No gap - immediate placement
      });

      // Step 3: Position tables (full width, no gaps)
      let tableY = chartAndMarkdownY; // Start right after charts (no gap)
      const tableHeight = 10; // Reduced from 12
      tableVisuals.forEach((apiVisual) => {
        visualLayouts.set(apiVisual.visual_id, {
          x: 0,
          y: tableY,
          w: 12,
          h: tableHeight,
        });
        tableY += tableHeight; // No gap - immediate placement
      });

      // Step 4: Position pie/donut and bar charts side-by-side (2 per row, no gaps)
      let sideBySideY = tableY; // Start right after tables (no gap)
      const sideBySideCharts = [...pieDonutVisuals, ...barCharts];
      const sideBySideHeight = 7; // Reduced from 9

      sideBySideCharts.forEach((apiVisual, index) => {
        const row = Math.floor(index / 2);
        const col = index % 2;
        // Calculate Y: start at sideBySideY, then add height for each completed row
        const currentY = sideBySideY + row * sideBySideHeight;
        visualLayouts.set(apiVisual.visual_id, {
          x: col * 6, // 0 or 6
          y: currentY, // No gap - immediate placement
          w: 6, // Half width
          h: sideBySideHeight,
        });
      });

      // Convert API visuals to internal Visual format
      const convertedVisuals = page.visuals.map((apiVisual): Visual => {
        // Map the API chart_type to our component name
        const componentType =
          chartTypeMapping[apiVisual.chart_type] || apiVisual.chart_type;

        // Check if this is a markdown visual (user-created)
        const isMarkdown =
          apiVisual.chart_type === "markdown" ||
          apiVisual.chart_type === "Markdown" ||
          componentType === "Markdown";

        // Prefer saved layout if exists, else computed map
        const saved = loadSavedLayout(currentData.report_id)?.[
          apiVisual.visual_id
        ];
        const layout = saved ||
          visualLayouts.get(apiVisual.visual_id) || {
            x: 0,
            y: totalKPIHeight,
            w: 12,
            h: 7,
          };

        const visual: Visual = {
          id: apiVisual.visual_id,
          type: isMarkdown ? "Markdown" : (componentType as Visual["type"]),
          title: apiVisual.title || "Untitled Visual",
          description: apiVisual.description,
          content: isMarkdown
            ? ((apiVisual as unknown as Record<string, unknown>)
                .markdown_content as string) ||
              (typeof apiVisual.data === "string" ? apiVisual.data : undefined)
            : undefined,
          position: {
            x: layout.x,
            y: layout.y,
            w: layout.w,
            h: layout.h,
          },
          isDefault: !isMarkdown,
          apiVisual: {
            ...(apiVisual as unknown as Record<string, unknown>),
            pageIndex,
          },
        };

        // Debug: Log each visual's position
        console.log(`Visual: ${apiVisual.title}`, {
          chartType: apiVisual.chart_type,
          componentType,
          position: visual.position,
          pageIndex,
        });

        return visual;
      });

      allConvertedVisuals.push(...convertedVisuals);
    });

    // Populate the context with all visuals from all pages
    setReportId(currentData.report_id);

    // Merge page visuals with existing visuals to preserve user-created visuals not on pages
    // Get visuals from pages (by visual_id from API)
    const pageVisualIds = new Set(allConvertedVisuals.map((v) => v.id));

    // Preserve existing visuals that aren't from pages (user-created markdown, etc.)
    // These are visuals that were created in VisualContainer but not yet placed on a page
    const existingVisualsNotFromPages = allVisuals.filter(
      (v) => !pageVisualIds.has(v.id)
    );

    // Combine page visuals with preserved visuals (existing visuals come first to preserve order)
    const mergedVisuals = [
      ...existingVisualsNotFromPages,
      ...allConvertedVisuals,
    ];
    setAllVisuals(mergedVisuals);

    // Create a map of existing visuals from currentBoardVisuals to preserve their positions
    // This is critical - it preserves user adjustments (drag/resize)
    const existingVisualsMap = new Map<string, Visual>();
    currentBoardVisuals.forEach((visual) => {
      existingVisualsMap.set(visual.id, visual);
    });

    // Group visuals by page for board display
    const visualsByPage = new Map<number, Visual[]>();

    // On initial load, add all visuals from pages to boardVisuals
    // After that, merge existing board visuals (preserving positions) with new visuals from pages
    if (isInitialLoad.current && currentBoardVisuals.length === 0) {
      // Initial load: add all visuals from pages
      allConvertedVisuals.forEach((visual) => {
        const pageIndex =
          (visual.apiVisual?.pageIndex as number | undefined) ?? 0;
        if (!visualsByPage.has(pageIndex)) {
          visualsByPage.set(pageIndex, []);
        }
        visualsByPage.get(pageIndex)!.push(visual);
      });
      isInitialLoad.current = false;
    } else {
      // After initial load: ONLY preserve visuals that are already on the board
      // Do NOT recalculate positions - keep them exactly as the user left them
      // This preserves all user adjustments (drag, resize, move)

      // Simply use the visuals from currentBoardVisuals as-is - they already have the correct positions
      currentBoardVisuals.forEach((visual) => {
        const pageIndex =
          (visual.apiVisual?.pageIndex as number | undefined) ?? 0;
        if (!visualsByPage.has(pageIndex)) {
          visualsByPage.set(pageIndex, []);
        }
        // Keep the visual exactly as is - preserve its position and all properties
        visualsByPage.get(pageIndex)!.push(visual);
      });

      // Note: We don't add new visuals from allConvertedVisuals here because:
      // 1. New visuals are added via handleDrop (when user drags them)
      // 2. Visuals that are removed stay removed until user adds them back
      // 3. This preserves all user adjustments
    }

    // Sort visuals within each page by Y position
    const reorganizedVisuals: Visual[] = [];
    visualsByPage.forEach((visuals) => {
      const sorted = visuals.sort(
        (a, b) => a.position.y - b.position.y || a.position.x - b.position.x
      );
      reorganizedVisuals.push(...sorted);
    });

    // Only update boardVisuals if the visuals have actually changed
    // This prevents unnecessary re-renders and position resets
    const currentBoardVisualIds = new Set(currentBoardVisuals.map((v) => v.id));
    const newBoardVisualIds = new Set(reorganizedVisuals.map((v) => v.id));

    // Check if visuals have actually changed (new visual added or visual removed)
    // We don't check positions because we're preserving them
    const visualsChanged =
      currentBoardVisuals.length !== reorganizedVisuals.length ||
      ![...currentBoardVisualIds].every((id) => newBoardVisualIds.has(id)) ||
      ![...newBoardVisualIds].every((id) => currentBoardVisualIds.has(id));

    if (visualsChanged) {
      setBoardVisuals(reorganizedVisuals);
    } else {
      // Even if visuals haven't changed, make sure positions are synced
      // This handles the case where positions were updated via GridStack events
      // but the effect ran before the position update propagated
      const positionsMatch = reorganizedVisuals.every((newV) => {
        const oldV = currentBoardVisuals.find((v) => v.id === newV.id);
        if (!oldV) return true;
        return (
          oldV.position.x === newV.position.x &&
          oldV.position.y === newV.position.y &&
          oldV.position.w === newV.position.w &&
          oldV.position.h === newV.position.h
        );
      });

      // Only update if positions don't match (meaning user made adjustments)
      if (!positionsMatch) {
        setBoardVisuals(reorganizedVisuals);
      }
    }

    // Debug: Log visual sizes to verify they're correct
    console.log(
      "Reorganized visuals with sizes:",
      reorganizedVisuals.map((v) => ({
        id: v.id,
        title: v.title,
        position: v.position,
      }))
    );
    // Only run when currentData changes (report data from API)
    // We intentionally don't include boardVisuals to prevent recalculation on every change
    // boardVisuals is read from context at execution time, which gives us the latest value
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentData]);

  const handleDrop = (event: React.DragEvent, pageIndex: number) => {
    event.preventDefault();
    const visualData = event.dataTransfer.getData("visual");

    if (visualData) {
      try {
        const visual: Visual = JSON.parse(visualData);
        // Check if visual already exists on board
        if (!boardVisuals.find((v) => v.id === visual.id)) {
          // Use the visual's existing w and h values, or set reasonable defaults if missing
          let defaultSize = {
            w: visual.position?.w || 8,
            h: visual.position?.h || 5,
          };

          // Only use hardcoded defaults if the visual doesn't have proper w/h values
          if (!visual.position?.w || !visual.position?.h) {
            if (visual.id.startsWith("kpi-")) {
              defaultSize = { w: 3, h: 2 };
            } else if (visual.type === "ChartLineMultiple") {
              defaultSize = { w: 12, h: 6 };
            } else if (visual.type === "ChartBarMultipleUsage") {
              defaultSize = { w: 12, h: 6 };
            } else if (visual.type === "ChartPie") {
              defaultSize = { w: 6, h: 4 };
            } else if (visual.type === "Markdown") {
              defaultSize = { w: 8, h: 4 };
            } else {
              defaultSize = { w: 8, h: 5 };
            }
          }

          // Calculate drop position based on mouse coordinates
          const containerElement = event.currentTarget as HTMLElement;
          const gridElement = containerElement.querySelector(
            ".grid-stack"
          ) as HTMLElement;
          const targetElement = gridElement || containerElement;
          const rect = targetElement.getBoundingClientRect();

          // Get the drop position relative to the grid
          const dropX = event.clientX - rect.left;
          const dropY = event.clientY - rect.top;

          // Convert pixel position to grid coordinates
          const columnCount = 12;
          const cellHeight = 60;
          const cellWidth = rect.width / columnCount;

          const gridX = Math.floor(dropX / cellWidth);
          const gridY = Math.floor(dropY / cellHeight);

          const updatedVisual = {
            ...visual,
            position: {
              x: gridX,
              y: gridY,
              w: defaultSize.w,
              h: defaultSize.h,
            },
            apiVisual: {
              ...(visual.apiVisual || {}),
              pageIndex,
            } as Record<string, unknown>,
          };

          addVisualToBoard(updatedVisual);
        }
      } catch (error) {
        console.error("Error parsing visual data:", error);
      }
    }
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  const handleMarkdownClick = (visualId: string) => {
    const visual = boardVisuals.find((v) => v.id === visualId);
    if (visual && visual.type === "Markdown") {
      setEditingVisualId(visualId);
      setEditorContent(visual.content || "");
      setEditorTitle(visual.title || "");
      setEditorDescription(visual.description || "");
      setShowEditor(true);
    }
  };

  const handleSaveMarkdown = () => {
    if (editingVisualId) {
      const updatedVisual = {
        content: editorContent,
        title: editorTitle,
        description: editorDescription,
      };

      // Update in boardVisuals
      setBoardVisuals(
        boardVisuals.map((v) =>
          v.id === editingVisualId && v.type === "Markdown"
            ? { ...v, ...updatedVisual }
            : v
        )
      );

      // Also update in allVisuals so changes persist when removed from board
      setAllVisuals(
        allVisuals.map((v) =>
          v.id === editingVisualId && v.type === "Markdown"
            ? { ...v, ...updatedVisual }
            : v
        )
      );

      // Frontend demo - no backend sync needed for now
      console.log("Markdown saved (frontend only):", {
        visualId: editingVisualId,
        title: editorTitle,
        description: editorDescription,
        content: editorContent,
      });
    }
    setShowEditor(false);
    setEditingVisualId(null);
    setEditorContent("");
    setEditorTitle("");
    setEditorDescription("");
  };

  const handleRemoveVisual = (visualId: string) => {
    removeVisualFromBoard(visualId);
    console.log("Visual removed from board (frontend only):", visualId);
  };

  // Handle position changes from GridStack (drag/resize)
  const handlePositionChange = (node: GridStackNode, event?: Event) => {
    if (!node.el) return;

    // Get visual ID from the data attribute on the grid-stack-item
    const visualElement = node.el as HTMLElement;
    const visualId = visualElement.getAttribute("data-visual-id");

    if (!visualId) {
      console.warn("Could not find visual ID for position change");
      return;
    }

    // Update the visual position in boardVisuals
    updateVisualPosition(
      visualId,
      node.x ?? 0,
      node.y ?? 0,
      node.w ?? 12,
      node.h ?? 6
    );
  };

  // Update visual position in boardVisuals
  const updateVisualPosition = (
    visualId: string,
    x: number,
    y: number,
    w: number,
    h: number
  ) => {
    setBoardVisuals((prev) =>
      prev.map((visual) =>
        visual.id === visualId
          ? {
              ...visual,
              position: { x, y, w, h },
            }
          : visual
      )
    );
  };

  // Sync position/size changes to backend
  useEffect(() => {
    // TODO: Add GridStack event listeners for drag/resize end
    // and sync changes to backend
    console.log(
      "Board Visuals Positions:",
      boardVisuals.map((v) => ({
        id: v.id,
        title: v.title,
        position: v.position,
      }))
    );
  }, [boardVisuals]);

  // Refresh GridStack positions after visuals are loaded
  useEffect(() => {
    if (boardVisuals.length === 0) return;

    // Wait for DOM to be ready and grids to be initialized
    const refreshGrids = () => {
      // Use multiple requestAnimationFrame to ensure DOM is fully rendered
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          gridRefs.current.forEach((gridAPI) => {
            if (gridAPI && typeof gridAPI.refreshPositions === "function") {
              try {
                gridAPI.refreshPositions();
              } catch (error) {
                console.error("Error refreshing grid positions:", error);
              }
            }
          });

          // After refresh, on very first load capture actual layout from DOM and persist
          if (!hasSavedInitialLayout.current) {
            // small extra frame to allow GridStack to settle
            requestAnimationFrame(() => {
              const allLayouts: Array<{
                id: string;
                x: number;
                y: number;
                w: number;
                h: number;
              }> = [];
              gridRefs.current.forEach((gridAPI) => {
                if (gridAPI && typeof gridAPI.getCurrentLayout === "function") {
                  try {
                    const pageLayout = gridAPI.getCurrentLayout();
                    allLayouts.push(...pageLayout);
                  } catch {}
                }
              });

              if (allLayouts.length > 0) {
                // Persist to localStorage
                saveLayout(currentData.report_id, allLayouts);
                hasSavedInitialLayout.current = true;

                // Sync positions into state to exactly match DOM
                setBoardVisuals((prev) =>
                  prev.map((v) => {
                    const found = allLayouts.find((l) => l.id === v.id);
                    return found
                      ? {
                          ...v,
                          position: {
                            x: found.x,
                            y: found.y,
                            w: found.w,
                            h: found.h,
                          },
                        }
                      : v;
                  })
                );
              }
            });
          }
        });
      });
    };

    // Small delay to ensure grids are initialized
    const timeoutId = setTimeout(refreshGrids, 100);
    return () => clearTimeout(timeoutId);
  }, [boardVisuals]);

  // Group visuals by page for rendering
  const visualsByPage = new Map<number, Visual[]>();
  boardVisuals.forEach((visual) => {
    const pageIndex = (visual.apiVisual?.pageIndex as number | undefined) ?? 0;
    if (!visualsByPage.has(pageIndex)) {
      visualsByPage.set(pageIndex, []);
    }
    visualsByPage.get(pageIndex)!.push(visual);
  });

  // Include all pages in the rendering, even if they have no visuals
  currentData.pages.forEach((_, pageIndex) => {
    if (!visualsByPage.has(pageIndex)) {
      visualsByPage.set(pageIndex, []);
    }
  });

  // Get sorted page indices
  const pageIndices = Array.from(visualsByPage.keys()).sort((a, b) => a - b);

  const closeEditor = () => {
    setShowEditor(false);
    setEditingVisualId(null);
    setEditorContent("");
    setEditorTitle("");
    setEditorDescription("");
  };

  return (
    <main className="p-5 flex flex-col gap-6" data-export-target="visual-board">
      {/* Render each page as a separate container */}
      {pageIndices.map((pageIndex) => {
        const pageVisuals = visualsByPage.get(pageIndex) || [];
        const page = currentData.pages[pageIndex];
        const isLastPage = pageIndex === pageIndices[pageIndices.length - 1];

        return (
          <ReportPage
            key={pageIndex}
            page={page}
            pageIndex={pageIndex}
            pageVisuals={pageVisuals}
            isLastPage={isLastPage}
            gridRefs={gridRefs}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onRemoveVisual={handleRemoveVisual}
            onMarkdownClick={handleMarkdownClick}
            onAddPage={handleAddPage}
            onDeletePage={handleDeletePageRequest}
            onUpdatePageTitle={handleUpdatePageTitle}
            onPositionChange={handlePositionChange}
          />
        );
      })}

      {/* Editor Modal Popup for Markdown */}
      <MarkdownEditor
        isOpen={showEditor}
        title={editorTitle}
        description={editorDescription}
        content={editorContent}
        onTitleChange={setEditorTitle}
        onDescriptionChange={setEditorDescription}
        onContentChange={setEditorContent}
        onClose={closeEditor}
        onSave={handleSaveMarkdown}
      />

      {/* Delete Page Confirmation Dialog */}
      <DeleteConfirmDialog
        open={showDeletePageDialog}
        onOpenChange={setShowDeletePageDialog}
        onConfirm={handleConfirmDeletePage}
        title="Delete Page?"
        description={
          pageToDelete !== null
            ? `Are you sure you want to delete "${
                currentData.pages[pageToDelete]?.page_name ||
                `Page ${pageToDelete + 1}`
              }"? This action cannot be undone and all visuals on this page will be returned to the visual container.`
            : "Are you sure you want to delete this page? This action cannot be undone."
        }
        confirmText="Delete"
        cancelText="Cancel"
      />

      {/* Last Page Error Dialog */}
      <Dialog
        open={showLastPageErrorDialog}
        onOpenChange={setShowLastPageErrorDialog}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cannot Delete Page</DialogTitle>
            <DialogDescription>
              A report must have at least one page. You cannot delete the last
              page.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              onClick={() => setShowLastPageErrorDialog(false)}
              className="cursor-pointer"
            >
              OK
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
