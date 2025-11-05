"use client";
import * as React from "react";
import { Pin, Download } from "lucide-react";
import { Visualization } from "./Visualization";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import {
  exportToCSV,
  exportToExcel,
  exportToPNG,
  exportToSVG,
  VisualizationData,
} from "./utils/visualizationExport";
import {
  SaxCopyLinear,
  SaxExport1Linear,
  SaxExport1Twotone,
  SaxExport2Linear,
} from "@meysam213/iconsax-react";

function normalizeRows(
  viz: {
    columns?: string[];
    rows?: Array<Record<string, unknown>> | Array<unknown[]>;
  } | null
): unknown[][] | undefined {
  if (!viz?.rows) return undefined;
  const rowsAny = viz.rows as Array<Record<string, unknown>> | Array<unknown[]>;
  if (rowsAny.length === 0) return [];
  if (Array.isArray(rowsAny[0])) return rowsAny as unknown[][];
  const cols = viz.columns || [];
  return (rowsAny as Array<Record<string, unknown>>).map((r) =>
    cols.map((c) => r[c])
  ) as unknown[][];
}

export function VisualizationSection({
  messageId,
  visualizationData,
  isPinned,
  onTogglePin,
  showExportButtons,
  onToggleExportButtons,
  onComplete,
  allowInteraction,
  accent = "primary",
}: {
  messageId: string;
  visualizationData: VisualizationData extends null
    ? never
    : NonNullable<VisualizationData>;
  isPinned: boolean;
  onTogglePin: () => void;
  showExportButtons: boolean;
  onToggleExportButtons: () => void;
  onComplete?: () => void;
  allowInteraction?: boolean;
  accent?: "primary" | "green";
}) {
  // Notify parent once mounted (used to mark visualization completion)
  React.useEffect(() => {
    if (onComplete) onComplete();
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visualizationData) return null;

  const isTable =
    visualizationData.chart_type === "table" ||
    visualizationData.visual_type === "table";
  const isChart =
    !isTable && !!(visualizationData.data && visualizationData.data.length > 0);

  const accentColor = accent === "green" ? "green" : "primary";

  return (
    <div>
      <div className="flex items-center justify-between mb-2 ">
        <div className="flex items-center gap-2">
          <span
            className={
              accent === "green"
                ? "text-s2 pl-2 py-2 border-primary-500 border-l-3 font-bold text-primary-600 uppercase  "
                : "text-s2 pl-2 py-2 border-primary-500 border-l-3 font-bold text-primary-600 uppercase "
            }
          >
            Visualization
          </span>
        </div>
      </div>
      <Visualization
        viz={{
          chart_type:
            visualizationData.chart_type &&
            visualizationData.chart_type !== "null"
              ? visualizationData.chart_type
              : null,
          title: visualizationData.title || "Untitled",
          xlabel: visualizationData.xlabel || "X Axis",
          ylabel: visualizationData.ylabel || "Y Axis",
          data: visualizationData.data || [],
          columns: visualizationData.columns,
          rows: normalizeRows(visualizationData),
        }}
        containerId={`viz-${messageId}`}
      />
      <div className="flex items-center gap-2 mt-3 relative">
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={onTogglePin}
              className={`group flex items-center justify-center p-2 rounded-lg transition-all duration-200 cursor-pointer ${
                isPinned
                  ? "text-primary-400"
                  : "text-gray-600 hover:text-primary-400"
              }`}
            >
              <Pin
                className={`w-4 h-4 transition-all duration-200 rotate-45 ${
                  isPinned ? "fill-primary-500 text-primary-500" : ""
                }`}
              />
            </button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{isPinned ? "Pinned" : "Pin visualization"}</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={onToggleExportButtons}
              className={`group flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                showExportButtons
                  ? "text-primary-500"
                  : "text-gray-600 hover:text-primary-500"
              }`}
            >
              <SaxExport1Linear
                className={`w-4 h-4 transition-transform duration-200 ${showExportButtons}`}
              />
            </button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Export options</p>
          </TooltipContent>
        </Tooltip>

        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            showExportButtons
              ? "max-w-[500px] opacity-100"
              : "max-w-0 opacity-0"
          }`}
        >
          <div className="flex items-center gap-2 ml-2">
            {isTable && visualizationData.columns && visualizationData.rows && (
              <>
                <button
                  className="px-3 py-1.5 text-c1 bg-white border border-primary-500 text-primary-400 rounded-lg hover:bg-primary-50 hover:border-primary-300 hover:shadow-sm transition-all duration-200 whitespace-nowrap"
                  onClick={() => exportToExcel(visualizationData)}
                  title="Export as Excel with Korean currency formatting"
                >
                  Excel
                </button>
                <button
                  className="px-3 py-1.5 text-c1 bg-white border border-primary-500 text-primary-400 rounded-lg hover:bg-primary-50 hover:border-primary-300 hover:shadow-sm transition-all duration-200 whitespace-nowrap"
                  onClick={() => exportToCSV(visualizationData)}
                  title="Export as CSV with Korean currency formatting"
                >
                  CSV
                </button>
              </>
            )}

            {isChart && (
              <button
                className="px-3 py-1.5 text-c1  bg-white border border-primary-500 text-primary-400 rounded-lg hover:bg-primary-50 hover:border-primary-300 hover:shadow-sm transition-all duration-200 whitespace-nowrap"
                onClick={() => exportToPNG(visualizationData)}
                title="Export as high-quality PNG image"
              >
                PNG
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
