"use client";

import React from "react";
import { formatDashboardValue, formatDashboardValueWithCurrencyOriginal } from "@/utils/formatValue";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Area, CartesianGrid, XAxis, YAxis, ComposedChart, Line, Legend } from "recharts";

const chartConfig = {
  upper: {
    label: "Upper Bound",
    color: "#10B981",
  },
  forecast: {
    label: "Forecast",
    color: "#8B5CF6",
  },
  lower: {
    label: "Lower Bound",
    color: "#A78BFA",
  },
} satisfies ChartConfig;

const data = [
  { month: "December", value: 190000000000, upper: 220000000000, lower: 160000000000 },
  { month: "January", value: 180000000000, upper: 210000000000, lower: 150000000000 },
  { month: "February", value: 200000000000, upper: 230000000000, lower: 170000000000 },
];

const DashboardForecastChart = React.memo(function DashboardForecastChart() {
  // Custom legend that mirrors line styles (solid vs dashed)
  const LegendItem = React.useCallback(({ color, dashed, label }: { color: string; dashed?: boolean; label: string }) => (
    <div className="flex items-center gap-2">
      <svg width="28" height="10" viewBox="0 0 28 10" aria-hidden>
        <line
          x1="0"
          y1="5"
          x2="28"
          y2="5"
          stroke={color}
          strokeWidth={2}
          strokeDasharray={dashed ? "5 5" : undefined}
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[12px] text-muted-foreground">{label}</span>
    </div>
  ), []);

  const CustomLegend = React.useCallback(() => (
    <div className="flex justify-center gap-6 mt-2">
      <LegendItem color={chartConfig.forecast.color} label={chartConfig.forecast.label} />
      <LegendItem color={chartConfig.upper.color} dashed label={chartConfig.upper.label} />
      <LegendItem color={chartConfig.lower.color} dashed label={chartConfig.lower.label} />
    </div>
  ), [LegendItem]);
  // Build derived gap series so fills render ONLY between the bound and the main value
  // - lowerGap: area between lower and value (value - lower)
  // - upperGap: area between value and upper (upper - value)
  const bandData = React.useMemo(() => data.map((d) => ({
    ...d,
    lowerGap: Math.max(d.value - d.lower, 0),
    upperGap: Math.max(d.upper - d.value, 0),
  })), []);

  // Custom X-axis tick to add extra left margin on the first label (e.g., December)
  const renderCustomXTick = React.useCallback((props: any) => {
    const { x, y, payload, index } = props;
    const isFirst = index === 0;
    const dx = isFirst ? 25 : 0; // add 25px to the first label
    return (
      <text
        x={x}
        y={y}
        dy={16}
        dx={dx}
        textAnchor="middle"
        fill="var(--color-muted-foreground)"
        fontSize={13}
      >
        {payload?.value}
      </text>
    );
  }, []);

  return (
    <Card className="w-full shadow-none border-0">
      <CardHeader>
        <CardTitle className="text-h5 !text-primary-900">Sales Forecasting</CardTitle>
        <CardDescription className="text-p2 !text-muted-foreground">
          Showing the forecasting for the next 3 months
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer id="forecast-chart" config={chartConfig} className="h-[320px] w-full -mx-6 sm:-mx-12">
          <ComposedChart
            data={bandData}
            margin={{ top: 10, right: 10, left: 95, bottom: 28 }}
          >
            <defs>
              {/* Upper band gradient - green/teal */}
              <linearGradient id="colorUpperBand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#10B981" stopOpacity={0.1} />
              </linearGradient>
              {/* Lower band gradient - blue/lavender */}
              <linearGradient id="colorLowerBand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A78BFA" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#A78BFA" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="month"
              tick={renderCustomXTick}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fill: "var(--color-muted-foreground)", fontSize: 13, style: { whiteSpace: "nowrap" } }}
              tickLine={false}
              axisLine={false}
              tickMargin={15}
              width={105}
              tickFormatter={(value) => `₩ ${formatDashboardValue(value)}`}
              interval={0}
            />
            <Legend verticalAlign="bottom" align="center" content={<CustomLegend />} />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent 
                  indicator="line"
                  formatter={(value) => formatDashboardValueWithCurrencyOriginal(Number(value))}
                />
              }
            />
            {/* Lower band fill: between lower and value */}
            {/* Stack a transparent lower base with the lowerGap to achieve band-only fill */}
            <Area
              type="monotone"
              dataKey="lower"
              stackId="lowerBand"
              stroke="none"
              fill="transparent"
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="lowerGap"
              stackId="lowerBand"
              stroke="none"
              fill="url(#colorLowerBand)"
              fillOpacity={1}
              isAnimationActive={false}
            />

            {/* Upper band fill: between value and upper */}
            <Area
              type="monotone"
              dataKey="value"
              stackId="upperBand"
              stroke="none"
              fill="transparent"
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="upperGap"
              stackId="upperBand"
              stroke="none"
              fill="url(#colorUpperBand)"
              fillOpacity={1}
              isAnimationActive={false}
            />
            {/* Lower bound dashed line */}
            <Line
              type="monotone"
              dataKey="lower"
              stroke="#A78BFA"
              strokeDasharray="5 5"
              strokeWidth={1}
              dot={false}
              isAnimationActive={false}
            />
            {/* Forecast line (middle) - dashed */}
            <Line
              type="monotone"
              dataKey="value"
              stroke="#8B5CF6"
              strokeWidth={1}
              dot={false}
              isAnimationActive={false}
            />
            {/* Upper bound dashed line */}
            <Line
              type="monotone"
              dataKey="upper"
              stroke="#10B981"
              strokeDasharray="5 5"
              strokeWidth={1}
              dot={false}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ChartContainer>
        <p className="mt-4 text-left text-[13px] text-muted-foreground">
          December 2025 - February 2026
        </p>
      </CardContent>
    </Card>
  );
});

export default DashboardForecastChart;
