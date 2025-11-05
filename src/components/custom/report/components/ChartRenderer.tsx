import {
  LineChartAdapter,
  PieChartAdapter,
  DonutChartAdapter,
  StackedBarChartAdapter,
  WaterfallChartAdapter,
  TableAdapter,
  MultipleBarPurchaseAdapter,
  MultipleBarUsageAdapter,
  MultipleBarSettlementAdapter,
} from "../../charts/ChartAdapters";
import { Visual } from "@/types/visual";

interface ChartRendererProps {
  visual: Visual;
}

// Helper function to transform table data from rows/columns format
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function transformTableData(apiVisual: any) {
  // Check if data is in rows/columns format
  if (apiVisual.rows && apiVisual.columns) {
    // Transform rows array to {label, value} objects
    return (apiVisual.rows as unknown[][]).map((row: unknown[]) => ({
      label: row[0],
      value: row[1],
    }));
  }
  // Otherwise return data as-is
  return apiVisual.data;
}

export function ChartRenderer({ visual }: ChartRendererProps) {
  if (!visual.apiVisual) return null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const apiVisual = visual.apiVisual as any;
  const chartType = visual.type;

  // Use adapter components for charts that can use generic API data
  switch (chartType) {
    case "ChartLineMultiple":
      return (
        <LineChartAdapter
          data={apiVisual.data}
          title={visual.title}
          description={apiVisual.description}
          xLabel={apiVisual.x_label}
          yLabel={apiVisual.y_label}
        />
      );

    case "ChartPie":
      return (
        <PieChartAdapter
          data={apiVisual.data}
          title={visual.title}
          description={apiVisual.description}
        />
      );

    case "ChartPieDonut":
      return (
        <DonutChartAdapter
          data={apiVisual.data}
          title={visual.title}
          description={apiVisual.description}
        />
      );

    case "ChartBarStacked":
      return (
        <StackedBarChartAdapter
          data={apiVisual.data}
          title={visual.title}
          description={apiVisual.description}
          xLabel={apiVisual.x_label}
          yLabel={apiVisual.y_label}
        />
      );

    case "ChartWaterfall":
      return (
        <WaterfallChartAdapter
          data={apiVisual.data}
          title={visual.title}
          description={apiVisual.description}
          xLabel={apiVisual.x_label}
          yLabel={apiVisual.y_label}
        />
      );

    case "Table":
    case "TableTopSupplier":
      const supplierTableData = transformTableData(apiVisual);
      return (
        <TableAdapter
          data={supplierTableData}
          title={visual.title}
          description={apiVisual.description}
          labelHeader={apiVisual.columns?.[0] || "Supplier"}
          valueHeader={apiVisual.columns?.[1] || "Outstanding"}
        />
      );

    case "TableTopInstitute":
      const instituteTableData = transformTableData(apiVisual);
      return (
        <TableAdapter
          data={instituteTableData}
          title={visual.title}
          description={apiVisual.description}
          labelHeader={apiVisual.columns?.[0] || "Institute"}
          valueHeader={apiVisual.columns?.[1] || "Revenue"}
        />
      );

    case "ChartBar":
      // Use the purchase adapter for bar charts with purchase_amount
      return (
        <MultipleBarPurchaseAdapter
          data={apiVisual.data}
          title={visual.title}
          description={apiVisual.description}
          xLabel={apiVisual.x_label}
          yLabel={apiVisual.y_label}
        />
      );

    case "ChartBarMultipleUsage":
      // Use the usage adapter for usage profit/loss charts
      return (
        <MultipleBarUsageAdapter
          data={apiVisual.data}
          title={visual.title}
          description={apiVisual.description}
          xLabel={apiVisual.x_label}
          yLabel={apiVisual.y_label}
        />
      );

    case "ChartBarMultipleSettlementVsReceivables":
      // Use the settlement adapter for settlement vs receivables charts
      return (
        <MultipleBarSettlementAdapter
          data={apiVisual.data}
          title={visual.title}
          description={apiVisual.description}
          xLabel={apiVisual.x_label}
          yLabel={apiVisual.y_label}
        />
      );

    case "ChartBarCompare":
      // Detect if it's Settlement vs Receivables or Usage Profit/Loss
      // Check the first data item to determine which type
      const firstDataItem = apiVisual.data?.[0];

      if (firstDataItem) {
        // If has settled/receivables fields, it's Settlement vs Receivables
        if (
          "settled" in firstDataItem ||
          "receivables" in firstDataItem
        ) {
          return (
            <MultipleBarSettlementAdapter
              data={apiVisual.data}
              title={visual.title}
              description={apiVisual.description}
              xLabel={apiVisual.x_label}
              yLabel={apiVisual.y_label}
            />
          );
        }
        // If has net_profit/net_loss fields, it's Usage Profit/Loss
        else if (
          "net_profit" in firstDataItem ||
          "net_loss" in firstDataItem
        ) {
          return (
            <MultipleBarUsageAdapter
              data={apiVisual.data}
              title={visual.title}
              description={apiVisual.description}
              xLabel={apiVisual.x_label}
              yLabel={apiVisual.y_label}
            />
          );
        }
      }

      // Fallback to usage adapter if can't determine
      return (
        <MultipleBarUsageAdapter
          data={apiVisual.data}
          title={visual.title}
          description={apiVisual.description}
          xLabel={apiVisual.x_label}
          yLabel={apiVisual.y_label}
        />
      );

    default:
      console.warn(`Unknown chart type: ${chartType}`, apiVisual);
      return null;
  }
}

