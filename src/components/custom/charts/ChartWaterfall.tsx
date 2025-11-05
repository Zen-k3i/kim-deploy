"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  XAxis,
  YAxis,
  Cell,
  Label,
} from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ReportData, Visual, WaterfallDataItem } from "@/types/chart";
import { monthsBetween, formatKRWShort } from "@/lib/utils";
import { EditableHeader } from "@/components/shared/editable-header";

const chartConfig = {
  amount: {
    label: "Amount",
    color: "#347433",
  },
} satisfies ChartConfig;

export function ChartWaterfall({ data }: { data: ReportData }) {
  const months = monthsBetween(data.start_date, data.end_date, "label");
  const waterfallItem = data.pages[0].visuals.find(
    (i: Visual) => i?.chart_type === "waterfall"
  );
  const itemData = waterfallItem ?? {
    title: "",
    description: "",
    data: [],
  };
  const visualId = waterfallItem?.visual_id ?? "";

  function handleSave(payload: {
    visual_id: string;
    title: string;
    description: string;
  }) {
    console.log("save-visual-metadata", payload);
  }

  // ✅ Step 1: Clone and auto-calculate total (Net Profit)
  const waterfallItems = [...((itemData.data as WaterfallDataItem[]) || [])];
  const totalValue = waterfallItems
    .filter((i) => !i.amount)
    .reduce((acc, cur) => acc + cur.amount, 0);

  const hasTotal = waterfallItems.some((i) => i.amount);
  if (hasTotal) {
    const totalItem = waterfallItems.find((i) => i.amount);
    if (totalItem) totalItem.amount = totalValue;
  }

  // ✅ Step 2: Transform data for waterfall stacking
  let runningTotal = 0;
  let minCum = 0;
  let maxCum = 0;

  const chartData = waterfallItems.map((item) => {
    const start = runningTotal;
    const end = runningTotal + item.amount;
    const base = Math.min(start, end);
    const delta = Math.abs(item.amount);
    runningTotal = end;
    minCum = Math.min(minCum, base);
    maxCum = Math.max(maxCum, end);

    const isPositive = item.amount >= 0;
    const isTotal = item.amount || false;
    const color = isTotal ? "#1e3a8a" : isPositive ? "#347433" : "#B22222";

    return {
      label: item.label,
      base, // invisible base to position delta
      delta,
      cumulative: end,
      originalValue: item.amount,
      isPositive,
      isTotal,
      fill: color,
    };
  });

  return (
    <Card className="w-full max-w-5xl">
      <EditableHeader
        visualId={visualId}
        title={itemData.title || "Waterfall Chart"}
        description={`${months[0]} - ${months[months.length - 1]} · ${
          itemData.description || "Financial Summary"
        }`}
        onSave={handleSave}
      />
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              angle={-45}
              textAnchor="end"
              height={80}
            >
              <Label value="Categories" position="insideBottom" offset={-15} />
            </XAxis>
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(v: number) => formatKRWShort(v)}
            >
              <Label
                value="Amount (₩)"
                angle={-90}
                position="insideLeft"
                offset={-10}
                style={{ textAnchor: "middle" }}
              />
            </YAxis>
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  formatter={(value, name, props) => [
                    formatKRWShort(props.payload.originalValue),
                    "Amount",
                  ]}
                />
              }
            />
            {/* Invisible base bar to offset each step */}
            <Bar
              dataKey="base"
              stackId="a"
              fill="transparent"
              isAnimationActive={false}
            />
            {/* Visible delta bar (step) */}
            <Bar dataKey="delta" stackId="a" radius={[0, 0, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.fill}
                  stroke={entry.isTotal ? "#1e3a8a" : "none"}
                  strokeWidth={entry.isTotal ? 1.5 : 0}
                />
              ))}
            </Bar>
            {/* Zero baseline */}
            <ReferenceLine y={0} stroke="#e5e7eb" />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export default ChartWaterfall;
