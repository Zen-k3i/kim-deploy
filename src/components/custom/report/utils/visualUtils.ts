// Map API chart types to component names
export const chartTypeMapping: Record<string, string> = {
  line: "ChartLineMultiple",
  multiple_line: "ChartLineMultiple",
  bar: "ChartBar",
  multiple_bar: "ChartBar",
  compare_bar: "ChartBarCompare", // Can be either Settlement or Usage
  "bar-multiple": "ChartBarMultipleUsage",
  multiple_bar_top_5_usage_profit_loss: "ChartBarMultipleUsage",
  "bar-stacked": "ChartBarStacked",
  stacked_bar: "ChartBarStacked",
  pie: "ChartPie",
  donut: "ChartPieDonut",
  waterfall: "ChartWaterfall",
  table: "Table",
  "table-supplier": "TableTopSupplier",
  table_suppliers_outstanding: "TableTopSupplier",
  "table-institute": "TableTopInstitute",
  table_institute_revenue: "TableTopInstitute",
  multiple_bar_settlement_vs_receivables_monthly:
    "ChartBarMultipleSettlementVsReceivables",
  markdown: "Markdown",
  Markdown: "Markdown",
};
