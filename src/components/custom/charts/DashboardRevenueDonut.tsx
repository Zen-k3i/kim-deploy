"use client";

import React from "react";
import { formatDashboardValueWithCurrency, formatDashboardValueWithCurrencyOriginal } from "@/utils/formatValue";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

const chartConfig = {
  매출: { label: "매출", color: "#3B82F6" },
  회사설정매입01: { label: "회사설정매입01", color: "#60A5FA" },
  차량유지비: { label: "차량유지비", color: "#1E40AF" },
  복리후생비: { label: "복리후생비", color: "#8B5CF6" },
  others: { label: "Others", color: "#6366F1" },
} satisfies ChartConfig;

const data = [
  { name: "매출", value: 40500 },
  { name: "회사설정매입01", value: 30500 },
  { name: "차량유지비", value: 2500 },
  { name: "복리후생비", value: 4500 },
  { name: "Others", value: 154500 },
];

const COLORS = ["#DAE6FF", "#A7C2FF", "#7FA7FF", "#3A70E8", "#2D57B5"];

const DashboardRevenueDonut = React.memo(function DashboardRevenueDonut() {
  const { total, firstPercent, first } = React.useMemo(() => {
    const t = data.reduce((acc, cur) => acc + cur.value, 0);
    const f = data[0];
    const p = ((f.value / t) * 100).toFixed(2);
    return { total: t, first: f, firstPercent: p };
  }, []);
  
  return (
    <Card className="w-full h-full flex flex-col shadow-none border-0">
      <CardHeader>
        <div className="text-p2 text-tab-color">Daily Statistics</div>
        <CardTitle className="text-h5 !text-primary-900">Revenue by Transaction Type</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
      <div className="relative w-full h-[200px] md:h-[220px] lg:h-[300px] flex items-center justify-center my-auto">
          {/* Overlay centered over the chart */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center">
            <div className="text-sm text-muted-foreground">{first.name}</div>
            <div className="text-3xl font-bold leading-none text-foreground">{firstPercent}%</div>
          </div>
          <ChartContainer id="revenue-donut-chart" config={chartConfig} className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent 
                    nameKey="name"
                    formatter={(value) => formatDashboardValueWithCurrencyOriginal(Number(value) * 1000000)}
                  />
                }
              />
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                startAngle={90}
                endAngle={-270}
                paddingAngle={5}
                cornerRadius={12}
                minAngle={12}
                labelLine={false}
                outerRadius="90%"
                innerRadius="70%"
                dataKey="value"
                stroke="none"
                isAnimationActive={false}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
        <div className="mt-5 w-full flex flex-col gap-2 items-center justify-center">
          {data.map((item, index) => (
            <div key={item.name} className="w-[300px] lg:w-[220px] xl:w-[300px] flex items-center justify-between p-1 rounded-lg">
              <div className="flex items-center gap-3">
                <div
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <span className="text-p1 !font-semibold text-tab-color">{item.name}</span>
              </div>
              <span className="text-sm font-medium tabular-nums">
                {formatDashboardValueWithCurrency(item.value * 1000000)}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
});

export default DashboardRevenueDonut;

