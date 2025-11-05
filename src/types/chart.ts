// KPI data structure
export interface KPIData {
  total_sales: number;
  total_purchases: number;
  profit: number;
  profit_margin: number;
}

// Layout structure for visual positioning
export interface LayoutData {
  x: number;
  y: number;
  w: number;
  h: number;
}

// Line chart data (Revenue vs Spending)
export interface LineChartDataItem {
  label: string;
  revenue: number | string;
  spending: number | string;
}

// Multiple bar chart data (Top Suppliers)
export interface MultipleBarDataItem {
  label: string;
  purchase_amount: number;
}

// Settlement vs Receivables data
export interface SettlementReceivablesDataItem {
  label: string;
  amount: number;
}

// Alternate monthly shape used by some reports (month key with two series)
export interface SettlementReceivablesItem {
  label: string;
  settled: number | string;
  receivables: number | string;
}

// Top 5 Usage Profit/Loss data
export interface UsageProfitLossDataItem {
  label: string;
  net_profit: number;
  net_loss: number;
}

// Waterfall chart data
export interface WaterfallDataItem {
  label: string;
  amount: number;
}

// Stacked bar chart data (Supply vs Tax)
export interface StackedBarDataItem {
  label: string;
  supply: number;
  tax: number;
}

// Pie/Donut chart data
export interface PieChartDataItem {
  label: string;
  value: number;
}

// Table data for suppliers
export interface TableSupplierDataItem {
  supplier: string;
  outstanding: number;
}

// Table data for institutes
export interface TableInstituteDataItem {
  institute: string;
  revenue: number;
}

// Union type for all possible data items
export type ChartData =
  | LineChartDataItem[]
  | MultipleBarDataItem[]
  | SettlementReceivablesDataItem[]
  | SettlementReceivablesItem[]
  | UsageProfitLossDataItem[]
  | WaterfallDataItem[]
  | StackedBarDataItem[]
  | PieChartDataItem[]
  | TableSupplierDataItem[]
  | TableInstituteDataItem[];

// Visual/Chart item structure
export interface Visual {
  visual_id: string;
  title: string;
  description: string;
  chart_type: string; // Changed from union type to string to match actual data
  layout: LayoutData;
  data?: ChartData; // Make data optional for table types
  x_label?: string; // Make optional
  y_label?: string; // Make optional
  columns?: string[]; // Add for table data
  rows?: unknown[]; // Add for table data
}

// Page structure
export interface Page {
  page_id: string;
  page_name: string;
  page_number: number;
  visuals: Visual[];
}

// Main report data structure
export interface ReportData {
  report_id: string;
  title: string;
  report_type: string; // Changed from union type to string to match actual data
  start_date: string;
  end_date: string;
  kpi?: KPIData; // Make kpi optional
  is_public?: boolean; // Add optional field for public status
  publish_link?: string | null; // Add optional field for publish link
  pages: Page[];
}

// API response structure
export interface ReportResponse {
  success: boolean;
  message: string;
  data: ReportData;
  status_code: number;
  timestamp: string;
}

// Legacy types for backward compatibility with old Daily_Data.ts structure
export interface ChartDataItem {
  label: string;
  sale_amt: number;
  buy_amt: number;
}

export interface ChartItem {
  visual_id: string;
  layout: LayoutData;
  data: {
    title: string;
    description: string;
    chart_type: string;
    data: ChartDataItem[];
  };
}

export interface ChartProps {
  data: ReportData;
  dataType?: "monthly" | "daily" | "yearly";
}

export interface ReportRequest {
  title: string;
  report_type: string;
  start_date: string;
  end_date: string;
}
