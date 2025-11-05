"use client";

import { TrendingUp } from "lucide-react";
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
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ReportData, Visual, PieChartDataItem } from "@/types/chart";
import { formatKRWShort, monthsBetween } from "@/lib/utils";
import { EditableHeader } from "@/components/shared/editable-header";

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  chrome: { label: "Chrome", color: "#347433" },
  safari: { label: "Safari", color: "#FFC107" },
  firefox: { label: "Firefox", color: "#FF6F3C" },
  edge: { label: "Edge", color: "#B22222" },
  other: { label: "Other", color: "#347433" },
} satisfies ChartConfig;

export function ChartPie({ data }: { data: ReportData }) {
  const months = monthsBetween(data.start_date, data.end_date, "label");
  const pieItem = data.pages[0].visuals.find(
    (i: Visual) => i?.chart_type === "pie"
  );
  const itemData = pieItem ?? { title: "", description: "", data: [] };
  // Color palette from CSS variables (globals.css --color-primary-300/400/500)
  const colorPalette = [
    "var(--color-primary-300)",
    "var(--color-primary-400)",
    "var(--color-primary-500)",
  ];
  const visualId = pieItem?.visual_id ?? "";
  function handleSave(payload: {
    visual_id: string;
    title: string;
    description: string;
  }) {
    // TODO: send to backend via service
    console.log("save-visual-metadata", payload);
  }

  const chartData = data.pages[0].visuals.find(
    (i: Visual) =>
      i?.chart_type === "pie" && i.title.includes("Customer Sales Distribution")
  );

  return (
    <Card className="w-full h-full flex flex-col p-4 gap-3">
      <EditableHeader
        visualId={visualId}
        title={chartData?.title ?? ""}
        description={chartData?.description ?? ""}
        onSave={handleSave}
        className="p-0"
      />
      <CardContent className="flex-1 w-full min-h-0 p-0">
        <ChartContainer config={chartConfig} className="mx-auto w-full h-full">
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData?.data}
              dataKey="value"
              nameKey="label"
              label={({ value, payload }) => `${payload.label} ${value}%`}
              labelLine={false}
            >
              {(chartData?.data as PieChartDataItem[])?.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={colorPalette[index % colorPalette.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
