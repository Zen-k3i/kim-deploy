import type { StoredVisuals } from "@/types/forecast";
import type { Visual } from "@/types/visual";

// Utility functions for converting forecast visuals to saved visuals

type ForecastData = {
  user_id: string;
  forecast_type: string;
  forecast_date_range: number;
  forecast_data: {
    start_date: string;
    end_date: string;
    predicted_data: {
      data_for_line_chart: Record<string, unknown>;
      data_for_table: Record<string, unknown>;
      model_performance: Record<string, unknown>;
      trend_analysis: Record<string, unknown>;
      key_drivers: Record<string, unknown>;
    };
  };
};

/**
 * Maps visual type keys to their corresponding data keys in the forecast response
 */
const VISUAL_TYPE_MAP: Record<keyof StoredVisuals, string> = {
  chart: "data_for_line_chart",
  saleTable: "data_for_table",
  modelPerformance: "model_performance",
  trend: "trend_analysis",
  keyDrivers: "key_drivers",
};

/**
 * Maps forecast visual types to report Visual types
 */
const VISUAL_TYPE_TO_REPORT_TYPE: Record<keyof StoredVisuals, Visual["type"]> =
  {
    chart: "ChartLineMultiple",
    saleTable: "Table",
    modelPerformance: "Markdown", // Model performance can be shown as markdown or a card
    trend: "Markdown", // Trend analysis can be shown as markdown
    keyDrivers: "Markdown", // Key drivers can be shown as markdown
  };

/**
 * Maps forecast visual types to their display titles
 */
const VISUAL_TYPE_TITLES: Record<keyof StoredVisuals, string> = {
  chart: "Forecast Chart",
  saleTable: "Forecast Table",
  modelPerformance: "Model Performance",
  trend: "Trend Analysis",
  keyDrivers: "Key Drivers",
};

/**
 * Extracts visual data from forecast data based on visual type
 * @param forecastDataObj - The forecast data object
 * @param visualType - The type of visual to extract
 * @returns The extracted visual data object or null if not found
 */
export function extractVisualData(
  forecastDataObj: ForecastData | null,
  visualType: keyof StoredVisuals
): Record<string, unknown> | null {
  if (!forecastDataObj) return null;

  const dataKey = VISUAL_TYPE_MAP[visualType];
  if (!dataKey) return null;

  return (
    forecastDataObj.forecast_data.predicted_data[
      dataKey as keyof typeof forecastDataObj.forecast_data.predicted_data
    ] || null
  );
}

/**
 * Converts forecast visual data to a Visual object that can be saved
 * @param visualType - The type of forecast visual
 * @param visualData - The extracted visual data
 * @param forecastDataObj - The full forecast data object for additional context
 * @param chartData - Optional chart data for line charts (already transformed)
 * @param tableData - Optional table data for tables (already transformed)
 * @returns A Visual object ready to be saved
 */
export function convertForecastVisualToSavedVisual(
  visualType: keyof StoredVisuals,
  visualData: Record<string, unknown> | null,
  forecastDataObj: ForecastData | null,
  chartData?: Array<{
    month: string;
    value: number;
    upper: number;
    lower: number;
  }>,
  tableData?: Array<{
    month: string;
    value: string;
    change: string;
    yoy: string;
  }>
): Visual | null {
  if (!visualData || !forecastDataObj) return null;

  const reportType = VISUAL_TYPE_TO_REPORT_TYPE[visualType];
  const title = VISUAL_TYPE_TITLES[visualType];
  const visualId = `forecast-${visualType}-${Date.now()}`;

  // For markdown types (modelPerformance, trend, keyDrivers), create content
  if (reportType === "Markdown") {
    let content = "";
    let description = "";

    if (visualType === "modelPerformance") {
      const perfData = visualData as {
        confidence_score?: number;
        risk_level?: string;
      };
      content = `## Model Performance\n\n**Confidence Score:** ${
        perfData.confidence_score || 0
      }%\n\n**Risk Level:** ${perfData.risk_level || "Unknown"}`;
      description = `Model performance metrics from ${forecastDataObj.forecast_type} forecast`;

      // Store the data in a way that's easily accessible for rendering
      return {
        id: visualId,
        type: "Markdown",
        title,
        description,
        content,
        position: { x: 0, y: 0, w: 200, h: 40 },
        isDefault: false,
        apiVisual: {
          forecastType: visualType,
          forecastData: visualData, // Contains confidence_score and risk_level
          fullForecastData: forecastDataObj,
        },
      };
    } else if (visualType === "trend") {
      // Trend analysis data is nested in a 'data' property
      const trendDataWrapper = visualData as {
        data?: {
          trend_direction?: string;
          trend_change_percentage?: number;
          trend_analysis_summary?: string;
        };
      };
      const trendData =
        trendDataWrapper?.data ||
        (visualData as {
          trend_direction?: string;
          trend_change_percentage?: number;
          trend_analysis_summary?: string;
        });

      content = `## Trend Analysis\n\n**Direction:** ${
        trendData.trend_direction || "Unknown"
      }\n\n**Change:** ${trendData.trend_change_percentage || 0}%\n\n${
        trendData.trend_analysis_summary || ""
      }`;
      description = `Trend analysis from ${forecastDataObj.forecast_type} forecast`;

      // Store the actual trend data (extracted from nested structure) for rendering
      return {
        id: visualId,
        type: "Markdown",
        title,
        description,
        content,
        position: { x: 0, y: 0, w: 200, h: 40 },
        isDefault: false,
        apiVisual: {
          forecastType: visualType,
          forecastData: trendData, // Store the actual trend data (not the wrapper)
          fullForecastData: forecastDataObj,
        },
      };
    } else if (visualType === "keyDrivers") {
      const driversData = visualData as {
        data?: Array<{
          key_driver_name?: string;
          key_driver_description?: string;
        }>;
      };
      const drivers = driversData.data || [];
      content = `## Key Drivers\n\n${drivers
        .map(
          (d, i) =>
            `${i + 1}. **${d.key_driver_name || "Unknown"}**\n   ${
              d.key_driver_description || ""
            }`
        )
        .join("\n\n")}`;
      description = `Key drivers from ${forecastDataObj.forecast_type} forecast`;

      // Store the data in a way that's easily accessible for rendering
      return {
        id: visualId,
        type: "Markdown",
        title,
        description,
        content,
        position: { x: 0, y: 0, w: 200, h: 40 },
        isDefault: false,
        apiVisual: {
          forecastType: visualType,
          forecastData: visualData, // Contains data array with key_driver_name and key_driver_description
          fullForecastData: forecastDataObj,
        },
      };
    }
  }

  // For chart types - store the transformed chart data
  if (reportType === "ChartLineMultiple") {
    return {
      id: visualId,
      type: "ChartLineMultiple",
      title,
      description: `${forecastDataObj.forecast_type} forecast for ${forecastDataObj.forecast_date_range} months`,
      position: { x: 0, y: 0, w: 200, h: 40 },
      isDefault: false,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      chartData: (chartData || []) as any, // Transformed data with month, value, upper, lower
      apiVisual: {
        forecastType: visualType,
        forecastData: visualData, // Raw data from API
        fullForecastData: forecastDataObj, // Full forecast object with all metadata
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        transformedChartData: chartData as any, // Also store transformed data in apiVisual for easy access
      },
    };
  }

  // For table types - store the transformed table data
  if (reportType === "Table") {
    return {
      id: visualId,
      type: "Table",
      title,
      description: `${forecastDataObj.forecast_type} forecast table`,
      position: { x: 0, y: 0, w: 200, h: 40 },
      isDefault: false,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      chartData: (tableData || []) as any, // Transformed table data with month, value, change, yoy
      apiVisual: {
        forecastType: visualType,
        forecastData: visualData, // Raw data from API
        fullForecastData: forecastDataObj, // Full forecast object with all metadata
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        transformedTableData: tableData as any, // Also store transformed data in apiVisual for easy access
      },
    };
  }

  return null;
}
