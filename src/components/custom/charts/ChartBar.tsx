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
  // CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ReportData, Visual, MultipleBarDataItem } from "@/types/chart";
import { formatKRWShort } from "@/lib/utils";
import { EditableHeader } from "@/components/shared/editable-header";

const chartConfig = {
  purchase_amount: {
    label: "Purchase Amount",
    color: "#347433",
  },
} satisfies ChartConfig;

export function ChartBar({ data }: { data: ReportData }) {
  const barItem = data.pages[0].visuals.find(
    (i: Visual) =>
      i?.chart_type === "multiple_bar" && i.title.includes("Top 10 Suppliers")
  );
  return (
    <Card className="w-full h-full flex flex-col p-4 gap-3">
      <EditableHeader
        visualId={barItem?.visual_id ?? ""}
        title={barItem?.title ?? ""}
        description={barItem?.description ?? ""}
        onSave={() => {}}
      />
      <CardContent className="p-0">
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={barItem?.data}
            margin={{ top: 16, right: 24, bottom: 56, left: 64 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            >
              <Label
                value={barItem?.x_label ?? ""}
                position="insideBottom"
                offset={-24}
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
                value={barItem?.y_label}
                angle={-90}
                position="insideLeft"
                offset={-24}
                style={{
                  textAnchor: "middle",
                  fontSize: "14px",
                }}
              />
            </YAxis>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="purchase_amount" fill="#347433" radius={8}>
              <LabelList
                dataKey="purchase_amount"
                position="top"
                formatter={(v: number) => formatKRWShort(v)}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
