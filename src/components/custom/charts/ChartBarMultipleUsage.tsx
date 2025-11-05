"use client";

import { TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  LabelList,
  Label,
} from "recharts";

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
import { ReportData, Visual, UsageProfitLossDataItem } from "@/types/chart";
import { monthsBetween, formatKRWShort } from "@/lib/utils";
import { UsageProfitLossChartDataTypes } from "@/lib/mockdata";

export const description = "A multiple bar chart";

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];

const chartConfig = {
  net_profit: {
    label: "Net Profit",
    color: "#347433",
  },
  net_loss: {
    label: "Net Loss",
    color: "#B22222",
  },
} satisfies ChartConfig;

export function ChartBarMultipleUsage({ data }: { data: ReportData }) {
  const chartData = data.pages[0].visuals.find(
    (i: Visual) =>
      i?.chart_type === "compare_bar" && i.title.includes("Top 5 Usage")
  );

  return (
    <Card className="w-full h-full flex flex-col p-4 gap-3">
      <CardHeader className="p-0">
        <CardTitle>{chartData?.title}</CardTitle>
        <CardDescription>{chartData?.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-0">
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData?.data}
            margin={{ top: 20, right: 30, left: 60, bottom: 60 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value}
            >
              <Label
                value={chartData?.x_label}
                position="insideBottom"
                offset={-30}
                style={{
                  textAnchor: "middle",
                  fontSize: "14px",
                }}
              />
            </XAxis>
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              domain={[0, (dataMax: number) => dataMax * 1.1]}
              allowDataOverflow={false}
              tickFormatter={(v: number) => formatKRWShort(v)}
            >
              <Label
                value={chartData?.y_label}
                angle={-90}
                position="insideLeft"
                offset={-30}
                style={{
                  textAnchor: "middle",
                  fontSize: "14px",
                }}
              />
            </YAxis>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" />}
            />
            <ChartLegend
              content={<ChartLegendContent />}
              className="mb-4"
              verticalAlign="top"
              align="center"
            />
            <Bar dataKey="net_profit" fill="#347433" radius={4}>
              <LabelList
                dataKey="net_profit"
                position="top"
                formatter={(v: number) => formatKRWShort(v)}
              />
            </Bar>
            <Bar dataKey="net_loss" fill="#B22222" radius={4}>
              <LabelList
                dataKey="net_loss"
                position="top"
                formatter={(v: number) => formatKRWShort(v)}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm"></CardFooter>
    </Card>
  );
}
