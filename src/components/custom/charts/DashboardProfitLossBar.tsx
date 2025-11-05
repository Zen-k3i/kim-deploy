"use client";

import React from "react";
import { formatDashboardValue, formatDashboardValueWithCurrency, formatDashboardValueWithCurrencyOriginal } from "@/utils/formatValue";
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
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ReferenceLine, Rectangle } from "recharts";

const ProfitLegendIcon = () => (
  <div
    className="h-2.5 w-2.5 shrink-0 rounded-full border bg-primary-100"
    style={{ borderColor: "var(--color-profit)" }}
  />
);

const LossLegendIcon = () => (
  <div
    className="h-2.5 w-2.5 shrink-0 rounded-full border bg-[#FFDADA]"
    style={{ borderColor: "var(--color-loss)" }}
  />
);

const chartConfig = {
  profit: {
    label: "Profit",
    color: "var(--color-primary-500)",
    icon: ProfitLegendIcon,
  },
  loss: {
    label: "Loss",
    color: "var(--color-destructive)",
    icon: LossLegendIcon,
  },
} satisfies ChartConfig;

const data = [
  { institute: "테스트기업4", profit: 15000, loss: 8000 },
  { institute: "테스트기업2", profit: 12000, loss: 5000 },
  { institute: "테스트기업3", profit: 18000, loss: 12000 },
  { institute: "테스트기업5", profit: 14000, loss: 7000 },
  { institute: "테스트기업1", profit: 16000, loss: 9000 },
];

const DashboardProfitLossBar = React.memo(function DashboardProfitLossBar() {
  // Ensure bars align exactly with x-axis by fixing the domain to max(total)
  const { sortedData, maxProfit, maxLoss } = React.useMemo(() => {
    const sorted = [...data]
      .map((d) => ({
        ...d,
        // Keep original total for sorting (profit + original loss value)
        total: d.profit + d.loss,
        // Render loss to the left by making it negative while preserving dataKey 'loss'
        loss: -d.loss,
      }))
      .sort((a, b) => b.total - a.total);
    const maxP = sorted.reduce((m, d) => Math.max(m, d.profit), 0);
    const maxL = sorted.reduce((m, d) => Math.max(m, Math.abs(d.loss)), 0);
    return { sortedData: sorted, maxProfit: maxP, maxLoss: maxL };
  }, []);

  return (
    <Card className="w-full shadow-none border-0">
      <CardHeader>
        <CardTitle className="text-h5 !text-primary-900">Profit vs Loss by Institute</CardTitle>
        <CardDescription className="text-p2 !text-muted-foreground">Comparative analysis</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer id="profit-loss-bar-chart" config={chartConfig} className="h-[350px] w-full">
          <BarChart
            data={sortedData}
            layout="vertical"
            margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
            stackOffset="sign"
          >
            <ReferenceLine x={0} stroke="#9CA3AF" />
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis
              type="number"
              tickLine={false}
              axisLine={false}
              domain={[-maxLoss, maxProfit]}
              tickMargin={12}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 13 }}
              tickFormatter={(value) => {
                // Value is already in thousands, convert to actual value for formatting
                const actualValue = value * 1000;
                return `₩ ${formatDashboardValue(actualValue)}`;
              }}
            />
            <YAxis
              dataKey="institute"
              type="category"
              tickLine={false}
              axisLine={false}
              tickMargin={20}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 13 }}
              width={140}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  formatter={(value) => {
                    // Value is already in thousands, convert to actual value for formatting
                    const actualValue = Number(value) * 1000;
                    return formatDashboardValueWithCurrencyOriginal(actualValue);
                  }}
                />
              }
            />
            <ChartLegend
              content={<ChartLegendContent className="w-full gap-1 pt-4 justify-center" />}
              verticalAlign="bottom"
              align="center"
              wrapperStyle={{ width: "100%", left: 0, transform: "none" }}
            />
            <Bar
              dataKey="loss"
              stackId="a"
              fill="#FFDADA"
              stroke="var(--color-destructive)"
              strokeWidth={1.5}
              barSize={25}
              shape={<Rectangle radius={[0, 8, 8, 0]} />}
              isAnimationActive={false}
            />
            <Bar
              dataKey="profit"
              stackId="a"
              fill="var(--color-primary-100)"
              stroke="var(--color-primary-500)"
              strokeWidth={1.5}
              barSize={20}
              shape={<Rectangle radius={[0, 8, 8, 0]} />}
              isAnimationActive={false}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
});

export default DashboardProfitLossBar;

