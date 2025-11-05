"use client";

import { Pie, PieChart, Cell } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ReportData, Visual, PieChartDataItem } from "@/types/chart";

// Color palette for donut chart segments: sky-400, green-400, pink-400
const COLOR_PALETTE = [
  "#38bdf8", // sky-400
  "#4ade80", // green-400
  "#f472b6", // pink-400
] as const;

const chartConfig = {
  value: {
    label: "Paid",
    color: "#347433",
  },
  unpaid: {
    label: "Unpaid",
    color: "#B22222",
  },
} satisfies ChartConfig;

interface ChartPieDonutProps {
  data: ReportData;
}

export function ChartPieDonut({ data }: ChartPieDonutProps) {
  // Find the donut chart data
  const chartData = data.pages?.[0]?.visuals?.find(
    (visual: Visual) =>
      visual?.chart_type === "donut" &&
      visual.title?.includes("Payment Status (Paid vs Unpaid)")
  );

  // Early return if no data found
  if (!chartData?.data) {
    return (
      <Card className="flex flex-col w-xl">
        <CardHeader className="items-center pb-0">
          <CardTitle>No Data Available</CardTitle>
          <CardDescription>Payment status data not found</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const pieData = chartData.data as PieChartDataItem[];

  return (
    <Card className="flex flex-col w-xl">
      <CardHeader className="items-center pb-0">
        <CardTitle>{chartData.title}</CardTitle>
        <CardDescription>{chartData.description}</CardDescription>
      </CardHeader>

      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-[360px]"
        >
          <PieChart>
            <ChartLegend
              content={<ChartLegendContent />}
              className="mb-4"
              verticalAlign="top"
              align="center"
            />

            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent nameKey="label" />}
            />

            <Pie
              data={pieData}
              dataKey="value"
              nameKey="label"
              innerRadius={60}
              outerRadius={120}
              label={({ value, payload }) =>
                `${payload.label} ${Number(value).toFixed(1)}%`
              }
              labelLine={false}
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={`cell-${entry.label}-${index}`}
                  fill={COLOR_PALETTE[index % COLOR_PALETTE.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
