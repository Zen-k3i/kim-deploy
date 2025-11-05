"use client";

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
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ReferenceLine, ResponsiveContainer } from "recharts";
import React from "react";

const ProfitLegendIcon = () => (
  <div
    className="h-px w-6 shrink-0 rounded-sm"
    style={{ backgroundColor: "var(--color-profit)" }}
  />
);

const LossLegendIcon = () => (
  <div
    className="h-px w-6 shrink-0 rounded-sm"
    style={{ backgroundColor: "var(--color-loss)" }}
  />
);

const chartConfig = {
  profit: {
    label: "Profit",
    color: "#3B82F6",
    icon: ProfitLegendIcon,
  },
  loss: {
    label: "Loss",
    color: "#EF4444",
    icon: LossLegendIcon,
  },
} satisfies ChartConfig;

type NetSeriesPoint = { day: number; profit: number; loss: number };

const data: NetSeriesPoint[] = [
  { day: 1, profit: 22000000, loss: -17000000 },
  { day: 2, profit: 23500000, loss: -16500000 },
  { day: 3, profit: 21000000, loss: -17200000 },
  { day: 4, profit: 24500000, loss: -16800000 },
  { day: 5, profit: 22800000, loss: -17500000 },
  { day: 6, profit: 25200000, loss: -16200000 },
  { day: 7, profit: 23800000, loss: -16900000 },
  { day: 8, profit: 21800000, loss: -17300000 },
  { day: 9, profit: 24000000, loss: -16600000 },
  { day: 10, profit: 23200000, loss: -17100000 },
  { day: 11, profit: 24800000, loss: -16400000 },
  { day: 12, profit: 22500000, loss: -17600000 },
  { day: 13, profit: 24200000, loss: -16700000 },
  { day: 14, profit: 23000000, loss: -17000000 },
  { day: 15, profit: 25500000, loss: -16000000 },
  { day: 16, profit: 22000000, loss: -17400000 },
  { day: 17, profit: 23700000, loss: -16800000 },
  { day: 18, profit: 24400000, loss: -16300000 },
  { day: 19, profit: 22900000, loss: -17100000 },
  { day: 20, profit: 25100000, loss: -16100000 },
  { day: 21, profit: 23300000, loss: -16900000 },
  { day: 22, profit: 24700000, loss: -16500000 },
  { day: 23, profit: 22600000, loss: -17200000 },
  { day: 24, profit: 23900000, loss: -16700000 },
  { day: 25, profit: 24300000, loss: -16400000 },
  { day: 26, profit: 23100000, loss: -17000000 },
  { day: 27, profit: 24900000, loss: -16200000 },
  { day: 28, profit: 23400000, loss: -16800000 },
  { day: 29, profit: 24600000, loss: -16300000 },
  { day: 30, profit: 24000000, loss: -16600000 },
];

const DashboardNetProfitLoss = React.memo(function DashboardNetProfitLoss() {
  const [xLabelInterval, setXLabelInterval] = React.useState(1);

  React.useEffect(() => {
    const updateInterval = () => {
      const w = window.innerWidth;
      const interval = w < 520 ? 5 : w < 840 ? 3 : 1;
      setXLabelInterval(interval);
    };
    updateInterval();
    window.addEventListener("resize", updateInterval);
    return () => window.removeEventListener("resize", updateInterval);
  }, []);

  return (
    <Card className="w-full shadow-none border-0 flex flex-col min-h-[420px]">
      <CardHeader className="flex items-center justify-between space-y-0 pb-2">
        <div className="flex flex-col gap-2">
          <CardTitle className="text-h5 !text-primary-900">Net Profit vs Loss</CardTitle>
          <CardDescription className="text-p2 !text-muted-foreground">Showing the amount of June 2025</CardDescription>
        </div>
        <div className="px-3 py-2 rounded-md bg-primary-50 text-s2 text-primary-500">
          Daily
        </div>
      </CardHeader>
      <CardContent className="w-full flex-1 flex justify-center items-center">
        <ChartContainer id="net-profit-loss-chart" config={chartConfig} className="h-full min-h-[340px] w-full flex justify-center items-center">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
            <defs>
              <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-primary-100)" stopOpacity={0.9} />
                <stop offset="95%" stopColor="white" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorLoss" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0.5%" stopColor="white" stopOpacity={0} />
                <stop offset="99.5%" stopColor="#FFDADA" stopOpacity={0.9} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="day"
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 13 }}
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              interval={xLabelInterval}
            />
            <YAxis
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 13 }}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={85}
              tickFormatter={(value) => `₩ ${formatDashboardValue(value)}`}
            />
            <ReferenceLine
              y={0}
              stroke="#9CA3AF"
              strokeDasharray="4 4"
              ifOverflow="extendDomain"
              
            />
            <ChartTooltip
              cursor={true}
              content={
                <ChartTooltipContent 
                  indicator="line" 
                  label="Data Points"
                  formatter={(value) => formatDashboardValueWithCurrencyOriginal(Number(value))}
                />
              }
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Area
              type="monotone"
              dataKey="profit"
              stroke="var(--color-primary-500)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorProfit)"
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="loss"
              stroke="var(--color-destructive)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorLoss)"
              isAnimationActive={false}
            />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
});

export default DashboardNetProfitLoss;

