"use client";

import * as React from "react";
import { X } from "lucide-react";
import { Visual } from "@/types/visual";
import { Visualization } from "@/components/chat/Visualization";
import { VisualizationData as ExportVisualizationData } from "@/components/chat/utils/visualizationExport";

interface ChatStyleVisualItemProps {
  visual: Visual;
  onRemove: (visualId: string) => void;
}

// Normalize visualization data from different formats
function normalizeVisualizationData(
  visualizationData: Record<string, unknown> | undefined
): ExportVisualizationData | null {
  if (!visualizationData) return null;

  // Check if it's already in the correct format
  if (
    visualizationData.chart_type ||
    visualizationData.visual_type ||
    visualizationData.data ||
    visualizationData.rows
  ) {
    return {
      chart_type: (visualizationData.chart_type ||
        visualizationData.visual_type ||
        null) as "bar" | "line" | "pie" | "table" | null,
      title: (visualizationData.title ||
        visualizationData.chart_title ||
        "Untitled") as string,
      xlabel: (visualizationData.xlabel ||
        visualizationData.x_axis_label ||
        "X Axis") as string,
      ylabel: (visualizationData.ylabel ||
        visualizationData.y_axis_label ||
        "Y Axis") as string,
      description: visualizationData.description as string | undefined,
      data:
        (visualizationData.data as
          | Array<{ x: string; y: number }>
          | undefined) || undefined,
      columns: visualizationData.columns as string[] | undefined,
      rows: visualizationData.rows as
        | Array<Record<string, unknown>>
        | Array<unknown[]>
        | undefined,
    } as ExportVisualizationData;
  }

  return null;
}

export function ChatStyleVisualItem({
  visual,
  onRemove,
}: ChatStyleVisualItemProps) {
  // Extract visualization data from apiVisual
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const apiVisual = visual.apiVisual as any;
  const visualizationData = normalizeVisualizationData(
    apiVisual?.visualization_data || apiVisual?.visualizationData
  );

  if (!visualizationData) {
    // Fallback to regular rendering if no visualization data
    return null;
  }

  // Normalize rows data (matching VisualizationSection logic)
  function normalizeRows(
    rows: Array<Record<string, unknown>> | Array<unknown[]> | undefined,
    columns: string[] | undefined
  ): unknown[][] | undefined {
    if (!rows) return undefined;
    const rowsAny = rows as Array<Record<string, unknown>> | Array<unknown[]>;
    if (rowsAny.length === 0) return [];
    // If first row is an array, rows are already in the correct format
    if (Array.isArray(rowsAny[0])) return rowsAny as unknown[][];
    // Otherwise, treat as array of objects and convert using columns
    const cols = columns || [];
    return (rowsAny as Array<Record<string, unknown>>).map((r) =>
      cols.map((c) => r[c])
    ) as unknown[][];
  }

  // Prepare data for Visualization component
  const vizData = {
    chart_type:
      visualizationData.chart_type && visualizationData.chart_type !== "null"
        ? visualizationData.chart_type
        : null,
    title: visualizationData.title || visual.title || "Untitled",
    xlabel: visualizationData.xlabel || "X Axis",
    ylabel: visualizationData.ylabel || "Y Axis",
    description: visual.description,
    data: visualizationData.data || [],
    columns: visualizationData.columns,
    rows: normalizeRows(visualizationData.rows, visualizationData.columns),
  };

  return (
    <div
      key={visual.id}
      className="grid-stack-item"
      data-gs-x={visual.position.x}
      data-gs-y={visual.position.y}
      data-gs-w={visual.position.w}
      data-gs-h={visual.position.h}
      data-visual-id={visual.id}
    >
      <div className="grid-stack-item-content relative group h-full w-full bg-white rounded-lg border border-gray-200 p-4 overflow-hidden">
        {/* Remove button */}
        <button
          onClick={() => onRemove(visual.id)}
          className="absolute top-2 right-2 z-10 text-gray-500 p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-sm cursor-pointer"
        >
          <X size={20} />
        </button>

        {/* Chat-style visualization wrapper - simplified for report page */}
        <div className="h-full w-full flex flex-col overflow-auto">
          {/* Visualization component */}
          <div className="flex-1 min-h-0 w-full">
            <Visualization viz={vizData} containerId={`viz-${visual.id}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
