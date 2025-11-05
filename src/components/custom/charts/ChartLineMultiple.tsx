"use client";

import { TrendingUp } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
  LabelList,
  Label,
  BarChart,
  Bar,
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
import { ReportData, Visual, LineChartDataItem } from "@/types/chart";
import {
  monthsBetween,
  formatKRWShort,
  formatMonthDay,
  formatYearMonth,
} from "@/lib/utils";

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "#347433",
  },
  spending: {
    label: "Spending",
    color: "#B22222",
  },
} satisfies ChartConfig;

export function ChartLineMultiple({ data }: { data: ReportData }) {
  const chartData = data.pages[0].visuals.find(
    (i: Visual) =>
      i?.chart_type === "multiple_line" &&
      i.title.includes("Revenue vs Spending")
  );

  const isBarChart: boolean = (chartData?.data?.length ?? 0) <= 3;
  return (
    <div className="w-full h-full">
      {!isBarChart ? (
        <Card className="w-full h-full flex flex-col p-4 gap-3">
          <CardHeader className="p-0">
            <CardTitle>{chartData?.title}</CardTitle>
            <CardDescription>{chartData?.description}</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 min-h-0 p-0">
            <ChartContainer config={chartConfig}>
              <LineChart
                accessibilityLayer
                data={chartData?.data}
                margin={{ top: 20, right: 30, left: 60, bottom: 50 }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(v: string) => formatYearMonth(v)}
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
                  tickLine={true}
                  axisLine={true}
                  tickMargin={8}
                  domain={[0, (dataMax: number) => dataMax * 3.2]}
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
                  content={
                    <ChartTooltipContent
                      labelFormatter={(value) => formatYearMonth(value)}
                    />
                  }
                />
                <ChartLegend
                  content={<ChartLegendContent />}
                  className="mb-6"
                  verticalAlign="top"
                  align="center"
                />
                <Line
                  dataKey="revenue"
                  type="monotone"
                  stroke="#347433"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  dataKey="spending"
                  type="monotone"
                  stroke="#B22222"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
          <CardFooter>
            <div className="flex w-full items-start gap-2 text-sm">
              <div className="grid gap-2">
                <div className="flex items-center gap-2 leading-none font-medium"></div>
              </div>
            </div>
          </CardFooter>
        </Card>
      ) : (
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
                margin={{ top: 20, right: 30, left: 40, bottom: 0 }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => formatYearMonth(value)}
                  label={{
                    value: chartData?.x_label,
                    position: "insideBottom",
                    offset: -20,
                    style: {
                      textAnchor: "middle",
                      fontSize: "14px",
                    },
                  }}
                />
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
                  content={
                    <ChartTooltipContent
                      indicator="dashed"
                      labelFormatter={(value) => formatYearMonth(value)}
                    />
                  }
                />
                <ChartLegend
                  content={<ChartLegendContent />}
                  className="mb-2 flex-wrap gap-4 *:basis-auto *:justify-center"
                  verticalAlign="top"
                  align="center"
                />
                <Bar dataKey="revenue" fill="#347433" radius={4} />
                <Bar dataKey="spending" fill="#B22222" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
          <CardFooter>
            <div className="flex w-full items-start gap-2 text-sm">
              <div className="grid gap-2">
                <div className="flex items-center gap-2 leading-none font-medium"></div>
              </div>
            </div>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
