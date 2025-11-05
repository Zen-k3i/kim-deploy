"use client";

import React, { useEffect, useMemo, useState } from "react";
// Removed GridStack; this page renders a static layout
import { ChartRenderer } from "@/components/custom/report/components/ChartRenderer";
import { MarkdownWrapper } from "@/components/custom/report/components/MarkdownWrapper";
import { KPICardWrapper } from "@/components/custom/report/components/KPICardWrapper";
import { ForecastChartReport } from "@/components/custom/report/components/ForecastChartReport";
import { ForecastTableReport } from "@/components/custom/report/components/ForecastTableReport";
import { ModelPerformanceReport } from "@/components/custom/report/components/ModelPerformanceReport";
import { TrendDirectionReport } from "@/components/custom/report/components/TrendDirectionReport";
import { KeyDriversReport } from "@/components/custom/report/components/KeyDriversReport";

type PublishedVisual = {
  id: string;
  type: string;
  title?: string;
  description?: string;
  content?: string;
  chartData?: any;
  apiVisual?: any;
  position?: { x: number; y: number; w: number; h: number };
  pageIndex: number;
};

type PublishedData = {
  title?: string;
  pages?: Array<{ pageIndex: number; page_name?: string }>;
  visuals?: PublishedVisual[];
};

export default function SharedReportPage({
  params,
}: {
  params: Promise<{ id: string; page: string }>;
}) {
  // Unwrap params per Next.js requirement (params is a Promise in client comps)
  const { id, page } = React.use(params);
  const [visuals, setVisuals] = useState<PublishedVisual[]>([]);
  const [reportTitle, setReportTitle] = useState<string>("Shared Report");
  const [pages, setPages] = useState<
    Array<{ pageIndex: number; page_name?: string }>
  >([]);

  const pageIndex = useMemo(() => {
    const n = Number(page);
    return Number.isFinite(n) && n > 0 ? n - 1 : 0;
  }, [page]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`published-report:${id}`);
      if (!raw) return;
      const parsed = JSON.parse(raw) as PublishedData;
      setReportTitle(parsed.title || "Shared Report");
      const v = parsed.visuals || [];
      setVisuals(v);
      if (parsed.pages && parsed.pages.length > 0) {
        setPages(parsed.pages);
      } else {
        const maxIdx = v.reduce((m, x) => Math.max(m, x.pageIndex ?? 0), 0);
        setPages(
          Array.from({ length: maxIdx + 1 }, (_, i) => ({
            pageIndex: i,
            page_name: `Page ${i + 1}`,
          }))
        );
      }
    } catch {}
  }, [id]);

  const pageVisuals = useMemo(
    () => visuals.filter((v) => (v.pageIndex ?? 0) === pageIndex),
    [visuals, pageIndex]
  );

  const currentPage = useMemo(
    () => pages.find((p) => p.pageIndex === pageIndex),
    [pages, pageIndex]
  );

  return (
    <div className="p-5 flex flex-col gap-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold text-gray-900">{reportTitle}</h1>
        {currentPage && (
          <p className="text-gray-600">
            {currentPage.page_name || `Page ${pageIndex + 1}`}
          </p>
        )}
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {pageVisuals.map((visual) => {
          const apiVisual = visual.apiVisual as any;
          const isForecastVisual =
            visual.id.startsWith("forecast-") || apiVisual?.forecastType;
          const isKPI =
            (!isForecastVisual && apiVisual?.chart_type === "kpi") ||
            visual.id.startsWith("kpi-");

          const renderContent = () => {
            // Forecasts
            if (isForecastVisual && apiVisual?.forecastType) {
              const forecastType = apiVisual.forecastType as string;
              const fullForecastData = apiVisual.fullForecastData;

              if (
                forecastType === "chart" &&
                visual.type === "ChartLineMultiple"
              ) {
                const chartData =
                  (visual.chartData as
                    | Array<{
                        month: string;
                        value: number;
                        upper: number;
                        lower: number;
                      }>
                    | undefined) ||
                  (apiVisual?.transformedChartData as
                    | Array<{
                        month: string;
                        value: number;
                        upper: number;
                        lower: number;
                      }>
                    | undefined) ||
                  [];
                if (chartData.length > 0) {
                  return (
                    <ForecastChartReport
                      data={chartData}
                      forecastType={fullForecastData?.forecast_type || ""}
                      forecastDateRange={
                        fullForecastData?.forecast_date_range || 0
                      }
                      title={visual.title}
                    />
                  );
                }
              }

              if (forecastType === "saleTable" && visual.type === "Table") {
                const tableData =
                  (visual.chartData as
                    | Array<{
                        month: string;
                        value: string;
                        change: string;
                        yoy: string;
                      }>
                    | undefined) ||
                  (apiVisual?.transformedTableData as
                    | Array<{
                        month: string;
                        value: string;
                        change: string;
                        yoy: string;
                      }>
                    | undefined) ||
                  [];
                if (tableData.length > 0) {
                  return (
                    <ForecastTableReport
                      data={tableData}
                      forecastType={fullForecastData?.forecast_type || ""}
                      forecastDateRange={
                        fullForecastData?.forecast_date_range || 0
                      }
                      title={visual.title}
                    />
                  );
                }
              }

              if (
                forecastType === "modelPerformance" &&
                visual.type === "Markdown"
              ) {
                const forecastData = apiVisual.forecastData as {
                  confidence_score?: number;
                  risk_level?: string;
                };
                return (
                  <ModelPerformanceReport
                    confidenceScore={forecastData?.confidence_score}
                    riskLevel={forecastData?.risk_level}
                    title={visual.title}
                  />
                );
              }

              if (forecastType === "trend" && visual.type === "Markdown") {
                const forecastData = apiVisual.forecastData as {
                  trend_direction?: string;
                  trend_change_percentage?: number;
                  trend_analysis_summary?: string;
                };
                const trendChangePercent =
                  forecastData?.trend_change_percentage ?? 0;
                const trendPercentage = `${
                  trendChangePercent >= 0 ? "+" : ""
                }${trendChangePercent.toFixed(1)}%`;
                return (
                  <TrendDirectionReport
                    trendPercentage={trendPercentage}
                    trendDescription={
                      forecastData?.trend_analysis_summary || ""
                    }
                    direction={forecastData?.trend_direction || "Increase"}
                    title={visual.title}
                  />
                );
              }

              if (forecastType === "keyDrivers" && visual.type === "Markdown") {
                const forecastData = apiVisual.forecastData as {
                  data?: Array<{
                    key_driver_name?: string;
                    key_driver_description?: string;
                  }>;
                };
                const drivers =
                  forecastData?.data?.map((d) => ({
                    title: d.key_driver_name || "",
                    description: d.key_driver_description || "",
                  })) || [];
                return (
                  <KeyDriversReport drivers={drivers} title={visual.title} />
                );
              }
            }

            // Non-forecast
            if (visual.type === "Markdown") {
              return (
                <MarkdownWrapper
                  title={visual.title || "Untitled"}
                  content={visual.content}
                />
              );
            }
            if (isKPI) {
              return (
                <div className="w-full h-full rounded-lg overflow-hidden p-2.5">
                  <KPICardWrapper visual={visual as any} />
                </div>
              );
            }
            return (
              <div className="w-full h-full p-2.5 rounded-lg overflow-hidden">
                <ChartRenderer visual={visual as any} />
              </div>
            );
          };

          return (
            <div
              key={visual.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
            >
              <div className="p-2 border-b border-gray-100">
                <h3 className="text-sm font-medium text-gray-800 truncate">
                  {visual.title || "Untitled"}
                </h3>
              </div>
              <div className="p-2">{renderContent()}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
