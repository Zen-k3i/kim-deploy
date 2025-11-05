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
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts";

const chartConfig = {
  sales: {
    label: "Sales",
    color: "#407BFF",
  },
  purchases: {
    label: "Purchases",
    color: "#8164FF",
  },
} satisfies ChartConfig;

const data = [
  { month: "January", sales: 150000000, purchases: 120000000 },
  { month: "February", sales: 180000000, purchases: 140000000 },
  { month: "March", sales: 420000000, purchases: 260000000 },
  { month: "April", sales: 210000000, purchases: 155000000 },
  { month: "May", sales: 500000000, purchases: 150000000 },
  { month: "June", sales: 690000000, purchases: 450000000 },
];

const DashboardSalesPurchasesChart = React.memo(function DashboardSalesPurchasesChart() {
  return (
    <Card className="w-full shadow-none border-0 xl:h-[400px]">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex flex-col gap-2">
          <CardTitle className="text-h5 !text-primary-900">Sales vs Purchases</CardTitle>
          <CardDescription className="text-p2 !text-muted-foreground">
            Showing the amount for the last 6 months
          </CardDescription>
        </div>
        <div className="px-3 py-2 rounded-md bg-primary-50 text-s2 text-primary-500">
          Monthly
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer id="sales-purchases-chart" config={chartConfig} className="h-[250px] xl:h-[230px] w-full -mx-6 sm:-mx-8">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 8, left: 60, bottom: 0 }}
            >
            <defs>
              {/* 💙 Sales Gradient (Light Blue to White) */}
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#B5CCFF" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0.2} />
              </linearGradient>

              {/* 💜 Purchases Gradient (Light Purple to White) */}
              <linearGradient id="colorPurchases" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#999DFF" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0.2} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 13 }}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.substring(0, 3)}
            />
            <YAxis
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 13 }}
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              width={85}
              tickFormatter={(value) => `₩ ${formatDashboardValue(value)}`}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  indicator="line"
                  labelKey="month"
                  formatter={(value) => formatDashboardValueWithCurrencyOriginal(Number(value))}
                />
              }
            />

            <ChartLegend
              content={<ChartLegendContent className="w-full justify-center" />}
              verticalAlign="bottom"
            />
            {/* 💙 Sales Area */}
            <Area
              type="monotone"
              dataKey="sales"
              stroke="#407BFF"
              strokeWidth={1.5}
              fillOpacity={1}
              fill="url(#colorSales)"
              isAnimationActive={false}
              activeDot={{
                r: 5,
                strokeWidth: 2,
                fill: "#fff",
                stroke: "#407BFF",
              }}
            />

            {/* 💜 Purchases Area */}
            <Area
              type="monotone"
              dataKey="purchases"
              stroke="#8164FF"
              strokeWidth={1.5}
              fillOpacity={1}
              fill="url(#colorPurchases)"
              isAnimationActive={false}
              activeDot={{
                r: 5,
                strokeWidth: 2,
                fill: "#fff",
                stroke: "#8164FF",
              }}
            />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
        <p className="mt-2 text-left text-p2 text-muted-foreground">
          January - June 2025
        </p>
      </CardContent>
    </Card>
  );
});

export default DashboardSalesPurchasesChart;

