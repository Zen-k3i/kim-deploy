"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Label } from "recharts";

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
import type { ReportData, Visual } from "@/types/chart";
import { formatMonth, formatKRWShort } from "@/lib/utils";
import { compare_bar_chart_data } from "@/lib/mockdata";

const chartConfig = {
  settled: {
    label: "Settled",
    color: "#347433",
  },
  receivables: {
    label: "Receivables",
    color: "#FFC107",
  },
} satisfies ChartConfig;

export function ChartBarMultipleSettlementVsReceivables({
  data,
}: {
  data: ReportData;
}) {
  // const barItem = data.pages[0].visuals.find(
  //   (i: Visual) =>
  //     i?.chart_type === "compare_bar" &&
  //     i.title.includes("Settlement vs Receivables")
  // );
  const barItem = compare_bar_chart_data;
  // console.log(barItem?.data);
  // const itemData = barItem ?? { title: "", description: "", data: [] };
  // const reportType = data?.report_type;

  // // Normalize incoming shapes into a unified array
  // const raw = (barItem?.data as any[]) ?? [];
  // let chartData: { label: string; settled: number; receivables: number }[] = [];

  // if (reportType === "daily") {
  //   // Daily: two rows (Settled/Receivables) each with `amount`
  //   const settledAmt = Number(
  //     raw.find((r) => String(r.label).toLowerCase().includes("settled"))
  //       ?.amount ??
  //       raw[0]?.amount ??
  //       0
  //   );
  //   const receivablesAmt = Number(
  //     raw.find((r) => String(r.label).toLowerCase().includes("receivables"))
  //       ?.amount ??
  //       raw[1]?.amount ??
  //       0
  //   );
  //   const periodLabel = (data?.end_date || "").slice(0, 7).replace(/-/g, "");
  //   chartData = [
  //     { label: periodLabel, settled: settledAmt, receivables: receivablesAmt },
  //   ];
  // } else {
  //   chartData = raw.map((d: any) => ({
  //     label: String(d.label ?? d.month ?? ""),
  //     settled: Number(d.settled ?? d.Settled ?? d.amount ?? 0),
  //     receivables: Number(d.receivables ?? d.Receivables ?? 0),
  //   }));
  // }

  return (
    <Card className="w-3xl">
      <CardHeader>
        <CardTitle>{barItem?.title}</CardTitle>
        <CardDescription>{barItem?.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={barItem?.data}
            margin={{ top: 20, right: 30, left: 40, bottom: 0 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              // tickFormatter={(value) =>
              //   reportType === "daily"
              //     ? String(value)
              //     : formatMonth(String(value))
              // }
            ></XAxis>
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
            <Bar dataKey="settled" fill="#347433" radius={4} />
            <Bar dataKey="receivables" fill="#FFC107" radius={4} />
            <ChartLegend
              content={<ChartLegendContent />}
              className="mb-4"
              verticalAlign="top"
              align="center"
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
