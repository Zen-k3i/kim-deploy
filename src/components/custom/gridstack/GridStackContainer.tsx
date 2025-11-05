"use client";

import { useEffect, useRef, forwardRef, useImperativeHandle } from "react";
import { GridStack, GridStackOptions, GridStackNode } from "gridstack";
import "gridstack/dist/gridstack.min.css";

// Define the API you want to expose to the parent component
export interface GridStackAPI {
  addWidget: (node: GridStackNode) => void;
  refreshPositions: () => void;
  getCurrentLayout: () => Array<{ id: string; x: number; y: number; w: number; h: number }>;
}

interface GridProps {
  children?: React.ReactNode;
  options?: GridStackOptions;
  className?: string;
  style?: React.CSSProperties;
  onPositionChange?: (node: GridStackNode, event?: Event) => void;
}

// Use forwardRef to allow the parent component to get a ref to the GridStack API
const Grid = forwardRef<GridStackAPI, GridProps>(
  ({ children, options, className, style, onPositionChange }, ref) => {
    const gridRef = useRef<HTMLDivElement>(null);
    const gridInstance = useRef<GridStack | null>(null);
    const isInitialized = useRef(false);

    // Expose methods to the parent component via the ref
    useImperativeHandle(ref, () => ({
      addWidget: (widgetNode: GridStackNode) => {
        if (gridInstance.current) {
          gridInstance.current.addWidget(widgetNode);
        }
      },
      refreshPositions: () => {
        if (gridInstance.current && gridRef.current) {
          const items = gridRef.current.querySelectorAll(".grid-stack-item");

          if (items.length === 0) return;

          // Collect all widget data from DOM attributes
          const widgetsData: Array<{
            x: number;
            y: number;
            w: number;
            h: number;
            id?: string;
          }> = [];

          items.forEach((item) => {
            const htmlItem = item as HTMLElement;
            const x = parseInt(htmlItem.getAttribute("data-gs-x") || "0", 10);
            const y = parseInt(htmlItem.getAttribute("data-gs-y") || "0", 10);
            const w = parseInt(htmlItem.getAttribute("data-gs-w") || "12", 10);
            const h = parseInt(htmlItem.getAttribute("data-gs-h") || "6", 10);

            // Ensure data attributes are set
            htmlItem.setAttribute("data-gs-x", x.toString());
            htmlItem.setAttribute("data-gs-y", y.toString());
            htmlItem.setAttribute("data-gs-w", w.toString());
            htmlItem.setAttribute("data-gs-h", h.toString());

            widgetsData.push({ x, y, w, h });
          });

          // Use GridStack's load method to reload all widgets with their positions
          // This is the proper way to programmatically set widget positions
          try {
            gridInstance.current.batchUpdate();

            // First, ensure all items are widgets
            items.forEach((item, index) => {
              const htmlItem = item as HTMLElement;
              const data = widgetsData[index];

              // Check if already a widget
              const widgetNode = gridInstance.current?.engine.nodes.find(
                (n) => n.el === htmlItem
              );

              if (!widgetNode) {
                // Make it a widget if it isn't already
                try {
                  gridInstance.current?.makeWidget(htmlItem);
                } catch (error) {
                  console.error("Error making widget:", error);
                }
              }
            });

            // Now update all widget positions
            items.forEach((item, index) => {
              const htmlItem = item as HTMLElement;
              const data = widgetsData[index];
              const widgetNode = gridInstance.current?.engine.nodes.find(
                (n) => n.el === htmlItem
              );

              if (widgetNode) {
                widgetNode.x = data.x;
                widgetNode.y = data.y;
                widgetNode.w = data.w;
                widgetNode.h = data.h;
                // Update data attributes
                htmlItem.setAttribute("data-gs-x", data.x.toString());
                htmlItem.setAttribute("data-gs-y", data.y.toString());
                htmlItem.setAttribute("data-gs-w", data.w.toString());
                htmlItem.setAttribute("data-gs-h", data.h.toString());
              }
            });

            // End batch update - this triggers GridStack to apply positions automatically
            gridInstance.current.batchUpdate(false);

            // Force GridStack to apply layout by manually updating widget positions in the engine
            // GridStack uses the engine to calculate and apply transforms, so we trigger it
            requestAnimationFrame(() => {
              if (gridInstance.current && gridRef.current) {
                const cellHeight =
                  typeof gridInstance.current.opts.cellHeight === "number"
                    ? gridInstance.current.opts.cellHeight
                    : parseInt(
                        String(gridInstance.current.opts.cellHeight || 60),
                        10
                      );
                const marginNum =
                  typeof gridInstance.current.opts.margin === "number"
                    ? gridInstance.current.opts.margin
                    : parseInt(
                        String(gridInstance.current.opts.margin || 0),
                        10
                      );
                const columnCount =
                  typeof gridInstance.current.opts.column === "number"
                    ? gridInstance.current.opts.column
                    : 12;
                const gridWidth = gridRef.current.clientWidth || 0;
                const gridHeight = gridRef.current.clientHeight || 0;

                if (gridWidth === 0) return;

                // Ask GridStack to update nodes; let it compute transforms and sizes
                gridInstance.current.engine.nodes.forEach((node) => {
                  if (node.el) {
                    try {
                      gridInstance.current?.update(node.el as HTMLElement, {
                        x: node.x,
                        y: node.y,
                        w: node.w,
                        h: node.h,
                      });
                    } catch {}
                  }
                });
              }
            });
          } catch (error) {
            console.error("Error refreshing positions:", error);
          }
        }
      },
      getCurrentLayout: () => {
        const layout: Array<{
          id: string;
          x: number;
          y: number;
          w: number;
          h: number;
        }> = [];
        if (!gridRef.current) return layout;
        const items = gridRef.current.querySelectorAll(".grid-stack-item");
        items.forEach((item) => {
          const el = item as HTMLElement;
          const id = el.getAttribute("data-visual-id") || "";
          const x = parseInt(el.getAttribute("data-gs-x") || "0", 10);
          const y = parseInt(el.getAttribute("data-gs-y") || "0", 10);
          const w = parseInt(el.getAttribute("data-gs-w") || "12", 10);
          const h = parseInt(el.getAttribute("data-gs-h") || "6", 10);
          if (id) {
            layout.push({ id, x, y, w, h });
          }
        });
        return layout;
      },
    }));

    // Initialize GridStack AFTER children are rendered
    // This ensures GridStack.init() can read data-gs-* attributes from DOM elements
    // According to GridStack docs, GridStack.init() automatically reads data-gs-* attributes
    // from existing DOM elements with class "grid-stack-item"
    useEffect(() => {
      if (!gridRef.current || isInitialized.current) {
        return;
      }

      // Wait for children to be rendered in the DOM
      // GridStack.init() automatically reads data-gs-* attributes from existing DOM elements
      const initializeGrid = () => {
        if (!gridRef.current || gridInstance.current || isInitialized.current) {
          return;
        }

        try {
          // Initialize GridStack - disable auto-creating widgets from DOM
          // We'll explicitly load them with their positions
          const gridOptions = {
            ...options,
            disableOneColumnMode: true,
          };
          gridInstance.current = GridStack.init(gridOptions, gridRef.current);
          isInitialized.current = true;

          // Add event listeners to sync position changes
          if (onPositionChange && gridInstance.current) {
            gridInstance.current.on("change", (event, items) => {
              // Items is an array of GridStackNode that changed
              if (items && items.length > 0) {
                items.forEach((node) => {
                  if (node && node.el) {
                    onPositionChange(node, event);
                  }
                });
              }
            });
          }

          // After initialization, explicitly load widgets with their positions
          const items = gridRef.current.querySelectorAll(".grid-stack-item");
          if (items.length > 0) {
            console.log(
              `GridStack initialized with ${items.length} existing widget(s)`
            );

            // Collect all widget data with positions
            const widgetData: Array<{
              x: number;
              y: number;
              w: number;
              h: number;
              content?: string;
            }> = [];

            items.forEach((item) => {
              const htmlItem = item as HTMLElement;
              const x = parseInt(htmlItem.getAttribute("data-gs-x") || "0", 10);
              const y = parseInt(htmlItem.getAttribute("data-gs-y") || "0", 10);
              const w = parseInt(
                htmlItem.getAttribute("data-gs-w") || "12",
                10
              );
              const h = parseInt(htmlItem.getAttribute("data-gs-h") || "6", 10);

              console.log("Widget data:", {
                x,
                y,
                w,
                h,
                title: htmlItem.textContent?.substring(0, 30) || "unknown",
              });

              widgetData.push({ x, y, w, h });

              // Ensure data attributes are set
              htmlItem.setAttribute("data-gs-x", x.toString());
              htmlItem.setAttribute("data-gs-y", y.toString());
              htmlItem.setAttribute("data-gs-w", w.toString());
              htmlItem.setAttribute("data-gs-h", h.toString());
            });

            // Use GridStack's load API to set all positions in one call
            const widgetsToLoad = Array.from(items).map((item, index) => {
              const htmlItem = item as HTMLElement;
              const data = widgetData[index];
              return {
                x: data.x,
                y: data.y,
                w: data.w,
                h: data.h,
                el: htmlItem,
              } as any;
            });

            try {
              gridInstance.current?.load(widgetsToLoad);
            } catch (e) {
              console.warn("GridStack load failed, fallback to makeWidget", e);
              widgetsToLoad.forEach((w: any) => {
                try {
                  gridInstance.current?.makeWidget(w.el);
                  gridInstance.current?.update(w.el, {
                    x: w.x,
                    y: w.y,
                    w: w.w,
                    h: w.h,
                  });
                } catch {}
              });
            }
          }
        } catch (error) {
          console.error("Error initializing GridStack:", error);
        }
      };

      // Use multiple requestAnimationFrame to ensure DOM is fully rendered
      // This is critical for React where rendering is async
      // GridStack needs DOM elements to be present to read their data-gs-* attributes
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          initializeGrid();
        });
      });

      // Cleanup function to destroy the grid when the component unmounts
      return () => {
        if (gridInstance.current && isInitialized.current) {
          gridInstance.current.destroy(false);
          gridInstance.current = null;
          isInitialized.current = false;
        }
      };
    }, [options]); // Only re-initialize if options change, not when children change

    // Handle children changes - make GridStack aware of new widgets added dynamically
    useEffect(() => {
      if (!gridInstance.current || !isInitialized.current || !gridRef.current) {
        return;
      }

      // Wait for DOM to update
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!gridInstance.current || !gridRef.current) {
            return;
          }

          // Find all grid-stack-item elements that aren't widgets yet
          const items = gridRef.current.querySelectorAll(".grid-stack-item");

          items.forEach((item) => {
            const htmlItem = item as HTMLElement;

            // Check if this element is already a GridStack widget
            // GridStack adds 'ui-draggable' class when a widget is initialized
            const isWidget = htmlItem.classList.contains("ui-draggable");

            if (!isWidget) {
              // Read data attributes directly
              const x = parseInt(htmlItem.getAttribute("data-gs-x") || "0", 10);
              const y = parseInt(htmlItem.getAttribute("data-gs-y") || "0", 10);
              const w = parseInt(
                htmlItem.getAttribute("data-gs-w") || "12",
                10
              );
              const h = parseInt(htmlItem.getAttribute("data-gs-h") || "6", 10);

              // Log for debugging
              console.log("Making widget with position:", {
                x,
                y,
                w,
                h,
                title: htmlItem.textContent?.substring(0, 30) || "unknown",
              });

              try {
                // Ensure data attributes are set correctly
                htmlItem.setAttribute("data-gs-x", x.toString());
                htmlItem.setAttribute("data-gs-y", y.toString());
                htmlItem.setAttribute("data-gs-w", w.toString());
                htmlItem.setAttribute("data-gs-h", h.toString());

                // Use makeWidget to convert the element to a widget
                // This will read the data-gs-* attributes
                gridInstance.current?.makeWidget(htmlItem);
              } catch (error) {
                console.error("Error adding widget:", error);
              }
            }
          });
        });
      });
    }, [children]);

    return (
      <div
        ref={gridRef}
        className={`grid-stack ${className || ""}`}
        style={{ position: "relative", overflow: "hidden", ...style }}
      >
        {children}
      </div>
    );
  }
);

Grid.displayName = "Grid";

export default Grid;
