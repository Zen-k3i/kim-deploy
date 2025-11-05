"use client";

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
} from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell, ReferenceLine } from "recharts";

const chartConfig = {
  net: { label: "Net", color: "#10B981" },
} satisfies ChartConfig;

// Waterfall data structure
// For Revenue, Loss, and Tax: use base and delta to stack
// For Net Profit: it's a total bar starting from 0
const waterfallData = [
  { name: "Revenue", base: 0, delta: 180000, fill: "#3B82F6", isTotal: false },
  { name: "Loss", base: 180000, delta: -80000, fill: "#EF4444", isTotal: false },
  { name: "Tax", base: 100000, delta: -30000, fill: "#8B5CF6", isTotal: false },
  { name: "Net Profit", base: 0, delta: 70000, fill: "#10B981", isTotal: true },
];

export default function DashboardProfitComposition() {
  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Profit Composition</CardTitle>
            <CardDescription>June 2025</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[350px] w-full">
          <BarChart
            data={waterfallData}
            margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" tickLine={false} axisLine={false} />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `₩ ${(value / 1000).toFixed(0)}M`}
              domain={[0, 200000]}
              ticks={[0, 50000, 100000, 150000, 200000]}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent />}
            />
            {/* Invisible base bar for waterfall effect */}
            <Bar dataKey="base" stackId="a" fill="transparent" isAnimationActive={false} />
            {/* Visible delta bars - waterfall steps */}
            <Bar dataKey="delta" stackId="a" radius={8}>
              {waterfallData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

