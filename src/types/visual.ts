// Visual types for report builder

export type VisualType =
  | "ChartLineMultiple"
  | "ChartBar"
  | "ChartBarMultipleUsage"
  | "ChartBarStacked"
  | "ChartBarMultipleSettlementVsReceivables"
  | "ChartBarCompare"
  | "ChartPie"
  | "ChartPieDonut"
  | "ChartWaterfall"
  | "Table"
  | "TableTopSupplier"
  | "TableTopInstitute"
  | "Markdown";

export interface VisualPosition {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface BaseVisual {
  id: string;
  type: VisualType;
  position: VisualPosition;
  isDefault: boolean; // true for API fetched, false for user created
}

export interface ChartVisual extends BaseVisual {
  type: Exclude<VisualType, "Markdown">;
  title: string;
  description?: string;
  chartData?: Record<string, unknown>; // Chart-specific data from API
  apiVisual?: Record<string, unknown>; // Reference to the original API visual data
}

export interface MarkdownVisual extends BaseVisual {
  type: "Markdown";
  title?: string; // Optional title for markdown
  description?: string; // Optional description for markdown
  content?: string;
  apiVisual?: Record<string, unknown>;
}

export type Visual = ChartVisual | MarkdownVisual;

// For drag and drop
export interface DragData {
  visualId: string;
  visualType: VisualType;
  isNew: boolean; // true if dragging from container, false if moving on board
}
