import { X, Edit, Check, X as XIcon } from "lucide-react";
import { Visual } from "@/types/visual";
import { KPIType } from "../../charts/KPICardSingle";
import { KPICardWrapper } from "./KPICardWrapper";
import { ChartRenderer } from "./ChartRenderer";
import { MarkdownWrapper } from "./MarkdownWrapper";
import { ForecastChartReport } from "./ForecastChartReport";
import { ForecastTableReport } from "./ForecastTableReport";
import { ModelPerformanceReport } from "./ModelPerformanceReport";
import { TrendDirectionReport } from "./TrendDirectionReport";
import { KeyDriversReport } from "./KeyDriversReport";
import { ChatStyleVisualItem } from "./ChatStyleVisualItem";
import React, { useMemo, useState } from "react";
import { useVisualBoard } from "@/contexts/VisualBoardContext";
import { SaxEdit2Outline } from "@meysam213/iconsax-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface VisualItemProps {
  visual: Visual;
  onRemove: (visualId: string) => void;
  onMarkdownClick: (visualId: string) => void;
}

export function VisualItem({
  visual,
  onRemove,
  onMarkdownClick,
}: VisualItemProps) {
  const { setBoardVisuals } = useVisualBoard();
  const [showEditPanel, setShowEditPanel] = useState(false);
  // Check if this is a chat-style visual (stored from chat page)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const apiVisual = visual.apiVisual as any;
  const isChatStyleVisual =
    apiVisual?.visualization_data || apiVisual?.visualizationData;

  // Render chat-style visual if detected
  if (isChatStyleVisual) {
    return <ChatStyleVisualItem visual={visual} onRemove={onRemove} />;
  }

  // Check if this is a forecast visual
  const isForecastVisual =
    visual.id.startsWith("forecast-") || apiVisual?.forecastType;

  // Check if this is a KPI card by examining the API visual
  const isKPICard =
    (!isForecastVisual && apiVisual?.chart_type === "kpi") ||
    visual.id.startsWith("kpi-");

  // KPI cards are handled by KPICardWrapper; no need to infer type here

  // Determine if this visual supports x/y labels (subset of charts that use axes)
  const supportsAxisLabels = useMemo(() => {
    const t = visual.type;
    return (
      t === "ChartLineMultiple" ||
      t === "ChartBar" ||
      t === "ChartBarStacked" ||
      t === "ChartBarCompare" ||
      t === "ChartBarMultipleUsage" ||
      t === "ChartBarMultipleSettlementVsReceivables" ||
      t === "ChartWaterfall"
    );
  }, [visual.type]);

  const [editTitle, setEditTitle] = useState<string>(visual.title || "");
  const [editXLabel, setEditXLabel] = useState<string>(
    apiVisual?.x_label || ""
  );
  const [editYLabel, setEditYLabel] = useState<string>(
    apiVisual?.y_label || ""
  );

  const saveEdits = () => {
    setBoardVisuals((prev) =>
      prev.map((v) => {
        if (v.id !== visual.id) return v;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const vApi: any = v.apiVisual || {};
        const updatedApi = supportsAxisLabels
          ? { ...vApi, x_label: editXLabel, y_label: editYLabel }
          : vApi;
        return { ...v, title: editTitle, apiVisual: updatedApi };
      })
    );
    setShowEditPanel(false);
  };

  const cancelEdits = () => {
    setEditTitle(visual.title || "");
    setEditXLabel(apiVisual?.x_label || "");
    setEditYLabel(apiVisual?.y_label || "");
    setShowEditPanel(false);
  };

  // Render forecast visuals
  if (isForecastVisual && apiVisual?.forecastType) {
    const forecastType = apiVisual.forecastType as string;
    const fullForecastData = apiVisual.fullForecastData;

    // Forecast Chart
    if (forecastType === "chart" && visual.type === "ChartLineMultiple") {
      // Try to get chart data from multiple sources (with fallback)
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
      if (chartData && chartData.length > 0) {
        return (
          <div
            key={visual.id}
            className="grid-stack-item "
            data-gs-x={visual.position.x}
            data-gs-y={visual.position.y}
            data-gs-w={visual.position.w}
            data-gs-h={visual.position.h}
            data-visual-id={visual.id}
          >
            <div className="grid-stack-item-content relative group h-full w-full overflow-hidden">
              <button
                onClick={() => onRemove(visual.id)}
                className="absolute top-2 right-2 z-10 text-gray-500 p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-sm cursor-pointer"
              >
                <X size={20} />
              </button>
              <ForecastChartReport
                data={chartData}
                forecastType={fullForecastData?.forecast_type || ""}
                forecastDateRange={fullForecastData?.forecast_date_range || 0}
                title={visual.title}
              />
            </div>
          </div>
        );
      }
    }

    // Forecast Table
    if (forecastType === "saleTable" && visual.type === "Table") {
      // Try to get table data from multiple sources (with fallback)
      const tableData =
        (visual.chartData as
          | Array<{ month: string; value: string; change: string; yoy: string }>
          | undefined) ||
        (apiVisual?.transformedTableData as
          | Array<{ month: string; value: string; change: string; yoy: string }>
          | undefined) ||
        [];
      if (tableData && tableData.length > 0) {
        return (
          <div
            key={visual.id}
            className="grid-stack-item "
            data-gs-x={visual.position.x}
            data-gs-y={visual.position.y}
            data-gs-w={visual.position.w}
            data-gs-h={visual.position.h}
            data-visual-id={visual.id}
          >
            <div className="grid-stack-item-content relative group h-full w-full overflow-hidden">
              <button
                onClick={() => onRemove(visual.id)}
                className="absolute top-2 right-2 z-10 text-gray-500 p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-sm cursor-pointer"
              >
                <X size={20} />
              </button>
              <ForecastTableReport
                data={tableData}
                forecastType={fullForecastData?.forecast_type || ""}
                forecastDateRange={fullForecastData?.forecast_date_range || 0}
                title={visual.title}
              />
            </div>
          </div>
        );
      }
    }

    // Model Performance (Markdown)
    if (forecastType === "modelPerformance" && visual.type === "Markdown") {
      const forecastData = apiVisual.forecastData as {
        confidence_score?: number;
        risk_level?: string;
      };
      return (
        <div
          key={visual.id}
          className="grid-stack-item "
          data-gs-x={visual.position.x}
          data-gs-y={visual.position.y}
          data-gs-w={visual.position.w}
          data-gs-h={visual.position.h}
          data-visual-id={visual.id}
        >
          <div className="grid-stack-item-content relative group h-full w-full overflow-hidden">
            <button
              onClick={() => onRemove(visual.id)}
              className="absolute top-2 right-2 z-10 text-gray-500 p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-sm"
            >
              <X size={20} />
            </button>
            <ModelPerformanceReport
              confidenceScore={forecastData?.confidence_score}
              riskLevel={forecastData?.risk_level}
              title={visual.title}
            />
          </div>
        </div>
      );
    }

    // Trend Direction (Markdown)
    if (forecastType === "trend" && visual.type === "Markdown") {
      const forecastData = apiVisual.forecastData as {
        trend_direction?: string;
        trend_change_percentage?: number;
        trend_analysis_summary?: string;
      };
      // Format trend percentage like on the forecast page
      const trendChangePercent = forecastData?.trend_change_percentage ?? 0;
      const trendPercentage = `${
        trendChangePercent >= 0 ? "+" : ""
      }${trendChangePercent.toFixed(1)}%`;
      return (
        <div
          key={visual.id}
          className="grid-stack-item "
          data-gs-x={visual.position.x}
          data-gs-y={visual.position.y}
          data-gs-w={visual.position.w}
          data-gs-h={visual.position.h}
          data-visual-id={visual.id}
        >
          <div className="grid-stack-item-content relative group h-full w-full overflow-hidden">
            <button
              onClick={() => onRemove(visual.id)}
              className="absolute top-2 right-2 z-10 text-gray-500 p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-sm"
            >
              <X size={20} />
            </button>
            <TrendDirectionReport
              trendPercentage={trendPercentage}
              trendDescription={forecastData?.trend_analysis_summary || ""}
              direction={forecastData?.trend_direction || "Increase"}
              title={visual.title}
            />
          </div>
        </div>
      );
    }

    // Key Drivers (Markdown)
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
        <div
          key={visual.id}
          className="grid-stack-item "
          data-gs-x={visual.position.x}
          data-gs-y={visual.position.y}
          data-gs-w={visual.position.w}
          data-gs-h={visual.position.h}
          data-visual-id={visual.id}
        >
          <div className="grid-stack-item-content relative group h-full w-full overflow-hidden">
            <button
              onClick={() => onRemove(visual.id)}
              className="absolute top-2 right-2 z-10 text-gray-500 p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-sm"
            >
              <X size={20} />
            </button>
            <KeyDriversReport drivers={drivers} title={visual.title} />
          </div>
        </div>
      );
    }

    // If it's a forecast visual but doesn't match any condition, return null
    // (should not happen, but fallback for safety)
    return null;
  }

  return (
    <div
      key={visual.id}
      className="grid-stack-item "
      data-gs-x={visual.position.x}
      data-gs-y={visual.position.y}
      data-gs-w={visual.position.w}
      data-gs-h={visual.position.h}
      data-visual-id={visual.id}
    >
      <div className="grid-stack-item-content relative group h-full w-full overflow-hidden">
        {/* Remove button */}
        <button
          onClick={() => onRemove(visual.id)}
          className="absolute top-2 right-2 z-10 text-gray-500 p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-sm cursor-pointer"
          data-visual-id={visual.id}
        >
          <X size={20} />
        </button>
        {/* Edit button */}
        <button
          onClick={() => setShowEditPanel((s) => !s)}
          className="absolute top-2 right-10 z-10 text-gray-500 p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-sm cursor-pointer"
          title="Edit visual"
          data-visual-id={visual.id}
        >
          <SaxEdit2Outline width={20} height={20} />
        </button>
        <Dialog open={showEditPanel} onOpenChange={setShowEditPanel}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Edit visual</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-600 min-w-16">Title</label>
                <input
                  className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      saveEdits();
                    }
                  }}
                  placeholder="Visual title"
                />
              </div>
              {supportsAxisLabels && (
                <>
                  <div className="flex items-center gap-2">
                    <label className="text-sm text-gray-600 min-w-16">
                      X label
                    </label>
                    <input
                      className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm"
                      value={editXLabel}
                      onChange={(e) => setEditXLabel(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          saveEdits();
                        }
                      }}
                      placeholder="X axis label"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-sm text-gray-600 min-w-16">
                      Y label
                    </label>
                    <input
                      className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm"
                      value={editYLabel}
                      onChange={(e) => setEditYLabel(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          saveEdits();
                        }
                      }}
                      placeholder="Y axis label"
                    />
                  </div>
                </>
              )}
            </div>
            <DialogFooter className="gap-2">
              <button
                onClick={() => setShowEditPanel(false)}
                className="text-gray-700 bg-gray-100 hover:bg-gray-200 rounded px-3 py-1.5 text-sm cursor-pointer"
                title="Cancel"
              >
                Cancel
              </button>
              <button
                onClick={saveEdits}
                className="text-white bg-blue-600 hover:bg-blue-700 rounded px-3 py-1.5 text-sm cursor-pointer"
                title="Save"
              >
                Save
              </button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Chart, KPI or Markdown content */}
        {visual.type === "Markdown" ? (
          <MarkdownWrapper
            title={visual.title || "Untitled"}
            content={visual.content}
            onClick={() => onMarkdownClick(visual.id)}
          />
        ) : isKPICard ? (
          <div className="w-full h-full rounded-lg overflow-hidden p-2.5">
            <KPICardWrapper visual={visual} />
          </div>
        ) : (
          <div className="w-full h-full p-2.5 rounded-lg overflow-hidden">
            <ChartRenderer visual={visual} />
          </div>
        )}
      </div>
    </div>
  );
}
