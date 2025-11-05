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

export function ChartBarStacked({ data }: { data: ReportData }) {
  const barItem = data.pages[0].visuals.find(
    (i: Visual) =>
      i?.chart_type === "stacked_bar" && i.title.includes("Supply vs Tax")
  );
  return (
    <Card className="w-full h-full flex flex-col p-4 gap-3">
      <CardHeader className="p-0">
        <CardTitle>{barItem?.title}</CardTitle>
        <CardDescription>{barItem?.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-0">
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={barItem?.data}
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
                value={barItem?.x_label ?? ""}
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
                value={barItem?.y_label ?? ""}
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
      <CardFooter className="flex-col items-start gap-2 text-sm"></CardFooter>
    </Card>
  );
}
