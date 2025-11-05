"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ForecastDialog } from "@/components/forecast/forecast-dialog";
import { ConfirmNavigationDialog } from "@/components/forecast/confirm-navigation-dialog";
import { ForecastChart } from "@/components/forecast/forecast-chart";
import { ForecastTable } from "@/components/forecast/forecast-table";
import { ModelPerformance } from "@/components/forecast/model-performance";
import { TrendDirection } from "@/components/forecast/trend-direction";
import { KeyDrivers } from "@/components/forecast/key-drivers";
import { Button } from "@/components/ui/button";
import { PlusCircle, Loader2 } from "lucide-react";
import { StoredVisuals } from "@/types/forecast";
import { purchases_forecast_response } from "@/lib/forecast_mock_data/purchase_mock_data";
import { sales_forecast_response } from "@/lib/forecast_mock_data/sale_mock_data";
import { sale_3m_forecast } from "@/lib/forecast_mock_data/sale/sale_3m_forecast";
import { sale_6m_forecast } from "@/lib/forecast_mock_data/sale/sale_6m_forecast";
import { sale_9m_forecast } from "@/lib/forecast_mock_data/sale/sale_9m_forecast";
import { sale_12m_forecast } from "@/lib/forecast_mock_data/sale/sale_12m_forecast";
import { purchase_3m_forecast } from "@/lib/forecast_mock_data/purchase/purchase_3m_forecast";
import { purchase_6m_forecast } from "@/lib/forecast_mock_data/purchase/purchase_6m_forecast";
import { purchase_9m_forecast } from "@/lib/forecast_mock_data/purchase/purchase_9m_forecast";
import { purchase_3m_forecast as purchase_12m_forecast } from "@/lib/forecast_mock_data/purchase/purchase_12m_forecast";
import {
  extractVisualData,
  convertForecastVisualToSavedVisual,
} from "@/lib/forecast/visual-utils";
import { useSavedVisuals } from "@/contexts/SavedVisualsContext";
import { toastConfig } from "@/components/toast/toastConfig";

export default function ForecastingPage() {
  const router = useRouter();
  const { addSavedVisual } = useSavedVisuals();
  const [hasData, setHasData] = useState<boolean>(false);
  const [forecastType, setForecastType] = useState<"sale" | "purchase" | null>(
    null
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const [isRendering, setIsRendering] = useState<boolean>(false);
  const [forecastMonths, setForecastMonths] = useState<number | null>(null);
  const [storedVisuals, setStoredVisuals] = useState<StoredVisuals>({
    chart: false,
    trend: false,
    keyDrivers: false,
    modelPerformance: false,
    saleTable: false,
  });
  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  const shouldBlockNavigation =
    hasData || Object.values(storedVisuals).some((v) => v);

  // Warn on page refresh/close
  useEffect(() => {
    if (!shouldBlockNavigation) return;
    const beforeUnloadHandler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "If you refresh, the forecast content will be deleted.";
    };
    window.addEventListener("beforeunload", beforeUnloadHandler);
    return () =>
      window.removeEventListener("beforeunload", beforeUnloadHandler);
  }, [shouldBlockNavigation]);

  // Intercept in-app link navigations and show custom dialog
  useEffect(() => {
    const clickHandler = (e: MouseEvent) => {
      if (!shouldBlockNavigation) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const anchor = target.closest("a") as HTMLAnchorElement | null;
      if (!anchor) return;

      // Allow new tab/window or modifiers
      if (
        anchor.target === "_blank" ||
        (e as MouseEvent).metaKey ||
        (e as MouseEvent).ctrlKey ||
        (e as MouseEvent).shiftKey ||
        (e as MouseEvent).altKey
      ) {
        return;
      }

      const href = anchor.getAttribute("href");
      if (!href) return;
      if (href.startsWith("#")) return; // same-page anchors

      // External links: let browser handle default confirm
      try {
        const url = new URL(href, window.location.href);
        if (url.origin !== window.location.origin) return;
      } catch {
        // non-URL or relative path, continue
      }

      e.preventDefault();
      e.stopPropagation();
      setPendingHref(href);
      setConfirmOpen(true);
    };
    document.addEventListener("click", clickHandler, true);
    return () => document.removeEventListener("click", clickHandler, true);
  }, [shouldBlockNavigation]);

  const handleConfirmNavigate = () => {
    if (pendingHref) {
      const href = pendingHref;
      setConfirmOpen(false);
      setPendingHref(null);
      router.push(href);
    } else {
      setConfirmOpen(false);
    }
  };

  const handleGenerate = (type: string, months: number) => {
    console.log(`Generating ${type} forecast for ${months} months`);
    // Store the forecast type ("sale" or "purchase")
    setForecastType(type === "sale" ? "sale" : "purchase");
    setForecastMonths(months);
    // Sync with dialog: ensure at least 600ms loading before showing data
    setIsRendering(true);
    setTimeout(() => {
      setHasData(true);
      setIsRendering(false);
    }, 600);
  };

  const handleStoreVisual = async (visualType: keyof StoredVisuals) => {
    // Extract visual data using utility function
    const visualData = true;

    if (visualData && forecastDataObj) {
      // Convert forecast visual to saved visual format
      let chartDataForVisual:
        | Array<{
            month: string;
            value: number;
            upper: number;
            lower: number;
          }>
        | undefined;
      let tableDataForVisual:
        | Array<{ month: string; value: string; change: string; yoy: string }>
        | undefined;

      // Prepare chart data for chart type
      if (visualType === "chart") {
        chartDataForVisual = chartData;
      }

      // Prepare table data for table type
      if (visualType === "saleTable") {
        tableDataForVisual = tableData;
      }

      // const savedVisual = convertForecastVisualToSavedVisual(
      //   visualType,
      //   visualData,
      //   forecastDataObj,
      //   chartDataForVisual,
      //   tableDataForVisual
      // );

      if (true) {
        // Add to global saved visuals context
        // addSavedVisual(true);
        // Update local state to show "Stored" badge
        setStoredVisuals((prev) => ({
          ...prev,
          [visualType]: true,
        }));
        toastConfig.success(
          `${
            visualType.charAt(0).toUpperCase() + visualType.slice(1)
          } visual stored successfully`
        );
        console.log(`Saved ${visualType} visual to global state:`);
      } else {
        console.error(`Failed to convert ${visualType} visual data`);
      }
    } else {
      console.error(`Failed to extract ${visualType} visual data`);
    }
  };

  // Get the appropriate forecast data based on type
  const getForecastData = () => {
    if (!forecastType) return null;

    if (!forecastMonths) {
      return forecastType === "purchase"
        ? purchases_forecast_response.data
        : sales_forecast_response.data;
    }

    if (forecastType === "purchase") {
      switch (forecastMonths) {
        case 3:
          return purchase_3m_forecast.data;
        case 6:
          return purchase_6m_forecast.data;
        case 9:
          return purchase_9m_forecast.data;
        case 12:
          return purchase_12m_forecast.data;
        default:
          return purchases_forecast_response.data;
      }
    } else {
      switch (forecastMonths) {
        case 3:
          return sale_3m_forecast.data;
        case 6:
          return sale_6m_forecast.data;
        case 9:
          return sale_9m_forecast.data;
        case 12:
          return sale_12m_forecast.data;
        default:
          return sales_forecast_response.data;
      }
    }
  };

  const forecastDataObj = getForecastData();

  const FORECAST_TYPE: string = forecastDataObj?.forecast_type || "";
  const FORECAST_DATE_RANGE: number =
    Number(forecastDataObj?.forecast_date_range) || 0;

  // Transform data for components
  const chartData =
    forecastDataObj?.forecast_data.predicted_data.data_for_line_chart.data.map(
      (item: any) => ({
        month: item.month,
        value: item.predicted_value,
        upper: item.upper_bound,
        lower: item.lower_bound,
      })
    ) || [];

  const tableData =
    forecastDataObj?.forecast_data.predicted_data.data_for_table.rows.map(
      (row: any) => ({
        month: row[0] as string,
        value: `₩${(row[1] as number).toLocaleString()}`,
        change: `${(row[2] as number) >= 0 ? "+" : ""}${(
          row[2] as number
        ).toFixed(2)}%`,
        yoy: `${(row[3] as number) >= 0 ? "+" : ""}${(row[3] as number).toFixed(
          2
        )}%`,
      })
    ) || [];

  const modelPerformanceData = forecastDataObj?.forecast_data.predicted_data
    .model_performance.data || {
    confidence_score: 0,
    risk_level: "Low",
  };

  const trendAnalysisData = forecastDataObj?.forecast_data.predicted_data
    .trend_analysis.data || {
    trend_direction: "Increase",
    trend_change_percentage: 0,
    trend_analysis_summary: "",
  };

  const keyDriversSource =
    forecastDataObj?.forecast_data.predicted_data.key_drivers.data;
  const keyDriversArray: any[] = Array.isArray(keyDriversSource)
    ? keyDriversSource
    : keyDriversSource?.data || [];
  const keyDriversData = keyDriversArray.map((driver: any) => ({
    title: driver.key_driver_name,
    description: driver.key_driver_description,
  }));

  return (
    <div className="flex rounded-lg min-h-[calc(100vh-124px)] flex-col">
      <div className="mb-6 ">
        <h2 className="text-xl font-semibold mb-1 text-gray-900">
          Unlock future opportunities through accurate forecasting
        </h2>
        <p className="text-gray-500">
          Predict future trends and uncover new opportunities with smart,
          data-driven forecasting to help you plan with confidence.
        </p>
      </div>
      <div className="flex-1 overflow-auto bg-white rounded-lg justify-center items-center">
        {/* Content */}
        <main className="p-5 h-full flex justify-center items-center">
          {isRendering ? (
            // Loading state synced with dialog
            <section className="flex h-3/4 items-center justify-center ">
              <div className="flex items-center gap-3 text-gray-600">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Generating forecast...</span>
              </div>
            </section>
          ) : !hasData ? (
            // Empty State
            <section className="flex items-center justify-center min-h-[calc(100vh-250px)] ">
              <div
                onClick={() => setDialogOpen(true)}
                className="max-w-2xl flex flex-col items-center justify-center rounded-lg border-3 border-dashed border-blue-300 p-12 text-center cursor-pointer hover:border-blue-400 transition-colors"
              >
                <div className=" flex h-16 w-16 items-center justify-center rounded-full">
                  <PlusCircle size={40} className="text-primary-500" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-primary-500">
                  You have no forecasts yet
                </h3>
                <p className="mb-6 text-muted-foreground">
                  Click &quot;Forecast&quot; button below to forecast Sales or
                  Purchases for future insight
                </p>
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    setDialogOpen(true);
                  }}
                  className="bg-primary-500 hover:bg-primary-500/90"
                >
                  Forecast
                </Button>
              </div>
            </section>
          ) : (
            // Data View
            <div className="space-y-5">
              {/* Top Section - Sale Forecast Chart + Model Performance + Trend Direction */}
              <div className="grid gap-5 grid-cols-3">
                <ForecastChart
                  data={chartData}
                  isStored={storedVisuals.chart}
                  onStore={() => handleStoreVisual("chart")}
                  forecastType={FORECAST_TYPE || ""}
                  forecastDateRange={FORECAST_DATE_RANGE || 0}
                />

                {/* Right Column - Model Performance + Trend Direction */}
                <div className="space-y-5">
                  <ModelPerformance
                    confidenceScore={modelPerformanceData.confidence_score}
                    riskLevel={modelPerformanceData.risk_level}
                    isStored={storedVisuals.modelPerformance}
                    onStore={() => handleStoreVisual("modelPerformance")}
                  />

                  <TrendDirection
                    trendPercentage={`${
                      trendAnalysisData.trend_change_percentage >= 0 ? "+" : ""
                    }${trendAnalysisData.trend_change_percentage.toFixed(1)}%`}
                    trendDescription={trendAnalysisData.trend_analysis_summary}
                    direction={trendAnalysisData.trend_direction}
                    isStored={storedVisuals.trend}
                    onStore={() => handleStoreVisual("trend")}
                  />
                </div>
              </div>

              {/* Bottom Section - Table + Key Drivers */}
              <div className="grid gap-5 grid-cols-3">
                <ForecastTable
                  data={tableData}
                  isStored={storedVisuals.saleTable}
                  onStore={() => handleStoreVisual("saleTable")}
                  forecastType={FORECAST_TYPE || ""}
                  forecastDateRange={FORECAST_DATE_RANGE || 0}
                />

                <KeyDrivers
                  drivers={keyDriversData}
                  isStored={storedVisuals.keyDrivers}
                  onStore={() => handleStoreVisual("keyDrivers")}
                />
              </div>
            </div>
          )}
        </main>
      </div>
      <ForecastDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onGenerate={handleGenerate}
      />

      <ConfirmNavigationDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        onConfirm={handleConfirmNavigate}
      />
    </div>
  );
}
