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
  // CardFooter,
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
import { ReportData, Visual, StackedBarDataItem } from "@/types/chart";
import {
  monthsBetween,
  formatKRWShort,
  formatMonthDay,
  formatYearMonth,
} from "@/lib/utils";
import { StackedBarChartDataTypes } from "@/lib/mockdata";

const chartConfig = {
  supply: {
    label: "Supply",
    color: "#347433",
  },
  tax: {
    label: "Tax",
    color: "#FFC107",
  },
} satisfies ChartConfig;

export function ChartBarStackedTest({
  data,
}: {
  data: StackedBarChartDataTypes;
}) {
  const chartData = data;
  const itemData = data?.data;
  return (
    <Card className="w-full h-full flex flex-col p-4 gap-3">
      <CardHeader className="p-0">
        <CardTitle>{chartData.title}</CardTitle>
        <CardDescription>{chartData.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 p-0">
        <ChartContainer className="h-[360px] w-full" config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={itemData}
            margin={{ top: 0, right: 10, left: 30, bottom: 50 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => formatMonthDay(value)}
            >
              <Label
                value="Date"
                position="insideBottom"
                offset={-15}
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
                value="Amount (₩)"
                angle={-90}
                position="insideLeft"
                offset={-20}
                style={{
                  textAnchor: "middle",
                  fontSize: "14px",
                }}
              />
            </YAxis>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <ChartLegend
              content={<ChartLegendContent />}
              className="mb-2"
              verticalAlign="top"
              align="center"
            />
            <Bar
              dataKey="supply"
              stackId="a"
              fill="#347433"
              radius={[0, 0, 4, 4]}
            />
            <Bar
              dataKey="tax"
              stackId="a"
              fill="#FFC107"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
      {/* <CardFooter className="flex-col items-start gap-2 text-sm"></CardFooter> */}
    </Card>
  );
}
