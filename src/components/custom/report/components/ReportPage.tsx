import React, { useState } from "react";
import { Trash2, Edit2, Check, X } from "lucide-react";
import { GridStackNode } from "gridstack";
import Grid, { GridStackAPI } from "../../gridstack/GridStackContainer";
import { Page } from "@/types/chart";
import { Visual } from "@/types/visual";
import { VisualItem } from "./VisualItem";
import { AddPageButton } from "./AddPageButton";

interface ReportPageProps {
  page: Page;
  pageIndex: number;
  pageVisuals: Visual[];
  isLastPage: boolean;
  gridRefs: React.MutableRefObject<Map<number, GridStackAPI>>;
  onDrop: (event: React.DragEvent, pageIndex: number) => void;
  onDragOver: (event: React.DragEvent) => void;
  onRemoveVisual: (visualId: string) => void;
  onMarkdownClick: (visualId: string) => void;
  onAddPage: () => void;
  onDeletePage: (pageIndex: number) => void;
  onUpdatePageTitle?: (pageIndex: number, newTitle: string) => void;
  onPositionChange?: (node: GridStackNode, event?: Event) => void;
}

export function ReportPage({
  page,
  pageIndex,
  pageVisuals,
  isLastPage,
  gridRefs,
  onDrop,
  onDragOver,
  onRemoveVisual,
  onMarkdownClick,
  onAddPage,
  onDeletePage,
  onUpdatePageTitle,
  onPositionChange,
}: ReportPageProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editedTitle, setEditedTitle] = useState(page?.page_name || "");

  // Update local state when page name changes from outside
  React.useEffect(() => {
    setEditedTitle(page?.page_name || "");
  }, [page?.page_name]);

  const handleTitleSave = () => {
    if (onUpdatePageTitle && editedTitle.trim()) {
      onUpdatePageTitle(pageIndex, editedTitle.trim());
    }
    setIsEditingTitle(false);
  };

  const handleTitleCancel = () => {
    setEditedTitle(page?.page_name || "");
    setIsEditingTitle(false);
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleTitleSave();
    } else if (e.key === "Escape") {
      handleTitleCancel();
    }
  };

  return (
    <React.Fragment key={pageIndex}>
      <div
        className="flex justify-center w-full"
        onDrop={(e) => onDrop(e, pageIndex)}
        onDragOver={onDragOver}
      >
        <div
          className="bg-white border-2 border-dashed border-blue-300 transition-transform duration-300 rounded-lg p-5 w-full"
          data-export-page="true"
          data-page-index={pageIndex}
          data-page-title={page?.page_name || `Page ${pageIndex + 1}`}
          style={{
            aspectRatio: "210 / 297",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {page?.page_name !== undefined && (
            <div className="mb-5 pb-5 flex items-center justify-between border-b border-gray-200">
              {isEditingTitle ? (
                <div className="flex items-center gap-2 flex-1">
                  <input
                    type="text"
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                    onKeyDown={handleTitleKeyDown}
                    className="text-xl font-bold text-gray-800 border-2 border-blue-500 rounded px-2 py-1 flex-1 focus:outline-none focus:ring-2 focus:ring-blue-300"
                    autoFocus
                    placeholder="Page title"
                  />
                  <button
                    onClick={handleTitleSave}
                    className="text-green-600 hover:text-green-700 hover:bg-green-50 p-2 rounded transition-colors cursor-pointer"
                    title="Save title"
                  >
                    <Check size={18} />
                  </button>
                  <button
                    onClick={handleTitleCancel}
                    className="text-gray-500 hover:text-gray-700 hover:bg-gray-50 p-2 rounded transition-colors cursor-pointer"
                    title="Cancel editing"
                  >
                    <X size={18} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 flex-1 group">
                  <h2
                    className="text-xl font-bold text-gray-800 cursor-pointer select-none"
                    onDoubleClick={() => {
                      if (onUpdatePageTitle) {
                        setIsEditingTitle(true);
                      }
                    }}
                    title="Double-click to edit"
                  >
                    {page.page_name}
                  </h2>
                  {onUpdatePageTitle && (
                    <button
                      onClick={() => setIsEditingTitle(true)}
                      className="text-blue-500 hover:text-blue-700 hover:bg-blue-50 p-1.5 rounded transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                      title="Edit page title"
                    >
                      <Edit2 size={16} />
                    </button>
                  )}
                </div>
              )}
              <button
                onClick={() => onDeletePage(pageIndex)}
                className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded transition-colors cursor-pointer"
                title="Delete page"
              >
                <Trash2 size={20} />
              </button>
            </div>
          )}
          <Grid
            ref={(el) => {
              if (el) {
                gridRefs.current.set(pageIndex, el);
              }
            }}
            style={{
              width: "100%",
              flexGrow: 1,
              backgroundColor: "",
            }}
            options={{
              column: 12,
              cellHeight: 60,
              margin: 0,
              marginUnit: "px",
              removable: false,
              resizable: {
                handles: "n, ne, e, se, s, sw, w, nw",
              },
              draggable: {
                handle: ".grid-stack-item-content",
              },
              acceptWidgets: true,
              float: true,
              animate: true,
              staticGrid: false,
              minRow: 1,
              maxRow: 100,
              disableDrag: false,
              disableResize: false,
              alwaysShowResizeHandle: false,
            }}
            onPositionChange={onPositionChange}
          >
            {pageVisuals.map((visual) => (
              <VisualItem
                key={visual.id}
                visual={visual}
                onRemove={onRemoveVisual}
                onMarkdownClick={onMarkdownClick}
              />
            ))}
          </Grid>
        </div>
      </div>
      {/* Add Page Button */}
      {isLastPage && <AddPageButton onClick={onAddPage} />}
    </React.Fragment>
  );
}
