"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Label,
  LabelList,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  ReferenceLine,
} from "recharts";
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
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatKRWShort, formatYearMonth, formatMonthDay } from "@/lib/utils";
import type {
  LineChartDataItem,
  PieChartDataItem,
  StackedBarDataItem,
  WaterfallDataItem,
  TableSupplierDataItem,
  TableInstituteDataItem,
  MultipleBarDataItem,
  UsageProfitLossDataItem,
  SettlementReceivablesItem,
} from "@/types/chart";

// Universal date formatter that handles all three date formats
function formatDateLabel(label: string): string {
  if (!label) return label;

  const length = label.length;

  // Yearly format: "2023" (4 chars)
  if (length === 4) {
    return label; // Just return the year as-is
  }

  // Monthly format: "202301" (6 chars)
  if (length === 6) {
    return formatYearMonth(label); // Returns "Jan"
  }

  // Daily format: "20250501" (8 chars)
  if (length === 8) {
    return formatMonthDay(label); // Returns "May 01"
  }

  // Fallback for any other format
  return label;
}

// Generic Line Chart Adapter
export function LineChartAdapter({
  data,
  title,
  description,
  xLabel,
  yLabel,
}: {
  data: LineChartDataItem[];
  title: string;
  description?: string;
  xLabel?: string;
  yLabel?: string;
}) {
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

  const isBarChart = (data?.length ?? 0) <= 3;

  return (
    <Card className="w-full h-full flex flex-col shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && (
          <CardDescription className="text-xs">{description}</CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-4">
        <ChartContainer config={chartConfig} className="w-full h-full">
          {!isBarChart ? (
            <LineChart
              accessibilityLayer
              data={data}
              margin={{ top: 20, right: 30, left: 60, bottom: 50 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(v: string) => formatDateLabel(v)}
              >
                {xLabel && (
                  <Label
                    value={xLabel}
                    position="insideBottom"
                    offset={-30}
                    style={{ textAnchor: "middle", fontSize: "14px" }}
                  />
                )}
              </XAxis>
              <YAxis
                tickLine={true}
                axisLine={true}
                tickMargin={8}
                domain={[0, (dataMax: number) => dataMax * 1.2]}
                tickFormatter={(v: number) => formatKRWShort(v)}
              >
                {yLabel && (
                  <Label
                    value={yLabel}
                    angle={-90}
                    position="insideLeft"
                    offset={-30}
                    style={{ textAnchor: "middle", fontSize: "14px" }}
                  />
                )}
              </YAxis>
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    labelFormatter={(value) => formatDateLabel(value)}
                  />
                }
              />
              <ChartLegend
                content={<ChartLegendContent />}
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
          ) : (
            <BarChart
              accessibilityLayer
              data={data}
              margin={{ top: 20, right: 30, left: 40, bottom: 0 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="label"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => formatDateLabel(value)}
              >
                {xLabel && (
                  <Label
                    value={xLabel}
                    position="insideBottom"
                    offset={-20}
                    style={{ textAnchor: "middle", fontSize: "14px" }}
                  />
                )}
              </XAxis>
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                domain={[0, (dataMax: number) => dataMax * 1.1]}
                tickFormatter={(v: number) => formatKRWShort(v)}
              >
                {yLabel && (
                  <Label
                    value={yLabel}
                    angle={-90}
                    position="insideLeft"
                    offset={-30}
                    style={{ textAnchor: "middle", fontSize: "14px" }}
                  />
                )}
              </YAxis>
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    indicator="dashed"
                    labelFormatter={(value) => formatDateLabel(value)}
                  />
                }
              />
              <ChartLegend
                content={<ChartLegendContent />}
                verticalAlign="top"
                align="center"
              />
              <Bar dataKey="revenue" fill="#347433" radius={4} />
              <Bar dataKey="spending" fill="#B22222" radius={4} />
            </BarChart>
          )}
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

// Generic Pie Chart Adapter
export function PieChartAdapter({
  data,
  title,
  description,
}: {
  data: PieChartDataItem[];
  title: string;
  description?: string;
}) {
  const chartConfig = {
    value: { label: "Value" },
  } satisfies ChartConfig;

  // Color palette: sky-400, green-400, pink-400
  const colorPalette = [
    "#38bdf8", // sky-400
    "#4ade80", // green-400
    "#f472b6", // pink-400
  ];

  return (
    <Card className="w-full h-full flex flex-col shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && (
          <CardDescription className="text-xs">{description}</CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-4">
        <ChartContainer config={chartConfig} className="mx-auto w-full h-full">
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={data}
              dataKey="value"
              nameKey="label"
              label={({ value, payload }) => `${payload.label} ${value}%`}
              labelLine={false}
            >
              {data?.map((entry, index) => (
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

// Generic Donut Chart Adapter
export function DonutChartAdapter({
  data,
  title,
  description,
}: {
  data: PieChartDataItem[];
  title: string;
  description?: string;
}) {
  const chartConfig = {
    value: { label: "Value" },
  } satisfies ChartConfig;

  // Color palette: sky-400, green-400, pink-400
  const colorPalette = [
    "#38bdf8", // sky-400
    "#4ade80", // green-400
    "#f472b6", // pink-400
  ];

  return (
    <Card className="w-full h-full flex flex-col shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && (
          <CardDescription className="text-xs">{description}</CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-4">
        <ChartContainer config={chartConfig} className="mx-auto w-full h-full">
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={data}
              dataKey="value"
              nameKey="label"
              innerRadius={60}
              label={({ value, payload }) => `${payload.label}: ${value}%`}
              labelLine={false}
            >
              {data?.map((entry, index) => (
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

// Generic Stacked Bar Chart Adapter
export function StackedBarChartAdapter({
  data,
  title,
  description,
  xLabel,
  yLabel,
}: {
  data: StackedBarDataItem[];
  title: string;
  description?: string;
  xLabel?: string;
  yLabel?: string;
}) {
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

  // Check if data exists and has items
  if (!data || data.length === 0) {
    return (
      <Card className="w-full h-full flex flex-col shadow-sm">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">No data available</p>
        </CardContent>
      </Card>
    );
  }

  // Sanitize data - ensure supply and tax are numbers
  const sanitizedData = data.map((item) => ({
    label: item.label,
    supply:
      typeof item.supply === "string" ? parseFloat(item.supply) : item.supply,
    tax: typeof item.tax === "string" ? parseFloat(item.tax) : item.tax,
  }));

  return (
    <Card className="w-full h-full flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && (
          <CardDescription className="text-xs">{description}</CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-4">
        <ChartContainer config={chartConfig} className="w-full h-full">
          <BarChart
            accessibilityLayer
            data={sanitizedData}
            margin={{ top: 20, right: 30, left: 60, bottom: 50 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(v: string) => formatDateLabel(v)}
            >
              {xLabel && (
                <Label
                  value={xLabel}
                  position="insideBottom"
                  offset={-30}
                  style={{ textAnchor: "middle", fontSize: "14px" }}
                />
              )}
            </XAxis>
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(v: number) => formatKRWShort(v)}
            >
              {yLabel && (
                <Label
                  value={yLabel}
                  angle={-90}
                  position="insideLeft"
                  offset={-30}
                  style={{ textAnchor: "middle", fontSize: "14px" }}
                />
              )}
            </YAxis>
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <ChartLegend
              content={<ChartLegendContent />}
              verticalAlign="top"
              align="center"
            />
            <Bar
              dataKey="supply"
              stackId="a"
              fill="#347433"
              radius={[0, 0, 0, 0]}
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
    </Card>
  );
}

// Generic Waterfall Chart Adapter
export function WaterfallChartAdapter({
  data,
  title,
  description,
  xLabel,
  yLabel,
}: {
  data: WaterfallDataItem[];
  title: string;
  description?: string;
  xLabel?: string;
  yLabel?: string;
}) {
  const chartConfig = {
    amount: {
      label: "Amount",
      color: "#347433",
    },
  } satisfies ChartConfig;

  // Transform data for waterfall stacking
  let runningTotal = 0;
  const chartData = data.map((item) => {
    const start = runningTotal;
    const end = runningTotal + item.amount;
    const base = Math.min(start, end);
    const delta = Math.abs(item.amount);
    runningTotal = end;

    const isPositive = item.amount >= 0;
    const isTotal =
      item.label.toLowerCase().includes("profit") ||
      item.label.toLowerCase().includes("total");
    const color = isTotal ? "#1e3a8a" : isPositive ? "#347433" : "#B22222";

    return {
      label: item.label,
      base,
      delta,
      cumulative: end,
      originalValue: item.amount,
      isPositive,
      isTotal,
      fill: color,
    };
  });

  return (
    <Card className="w-full h-full flex flex-col shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && (
          <CardDescription className="text-xs">{description}</CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-4">
        <ChartContainer config={chartConfig} className="w-full h-full">
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{ top: 20, right: 30, left: 60, bottom: 60 }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              angle={-45}
              textAnchor="end"
              height={80}
            >
              {xLabel && (
                <Label value={xLabel} position="insideBottom" offset={-15} />
              )}
            </XAxis>
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(v: number) => formatKRWShort(v)}
            >
              {yLabel && (
                <Label
                  value={yLabel}
                  angle={-90}
                  position="insideLeft"
                  offset={-30}
                  style={{ textAnchor: "middle" }}
                />
              )}
            </YAxis>
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  formatter={(value, name, props) => [
                    formatKRWShort(props.payload.originalValue),
                    "Amount",
                  ]}
                />
              }
            />
            <Bar
              dataKey="base"
              stackId="a"
              fill="transparent"
              isAnimationActive={false}
            />
            <Bar dataKey="delta" stackId="a" radius={[0, 0, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.fill}
                  stroke={entry.isTotal ? "#1e3a8a" : "none"}
                  strokeWidth={entry.isTotal ? 1.5 : 0}
                />
              ))}
            </Bar>
            <ReferenceLine y={0} stroke="#e5e7eb" />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

// Generic Table Adapter (for supplier/institute tables)
export function TableAdapter({
  data,
  title,
  description,
  labelHeader,
  valueHeader,
}: {
  data:
    | TableSupplierDataItem[]
    | TableInstituteDataItem[]
    | Array<{ label: string; value: number }>;
  title: string;
  description?: string;
  labelHeader: string;
  valueHeader: string;
}) {
  // Transform data to ensure consistent format
  // Handle both {label, value} and {supplier/institute, outstanding/revenue} formats
  const transformedData =
    data?.map((item): { label: string; value: number } => {
      const itemRecord = item as Record<string, unknown>;
      // Check which format we have
      if (itemRecord.label !== undefined && itemRecord.value !== undefined) {
        return {
          label: String(itemRecord.label),
          value: Number(itemRecord.value),
        };
      } else if (
        itemRecord.supplier !== undefined &&
        itemRecord.outstanding !== undefined
      ) {
        return {
          label: String(itemRecord.supplier),
          value: Number(itemRecord.outstanding),
        };
      } else if (
        itemRecord.institute !== undefined &&
        itemRecord.revenue !== undefined
      ) {
        return {
          label: String(itemRecord.institute),
          value: Number(itemRecord.revenue),
        };
      }
      // Fallback - try to extract any string and number properties
      const keys = Object.keys(itemRecord);
      const labelKey = keys.find((k) => typeof itemRecord[k] === "string");
      const valueKey = keys.find((k) => typeof itemRecord[k] === "number");
      return {
        label: labelKey ? String(itemRecord[labelKey]) : "Unknown",
        value: valueKey ? Number(itemRecord[valueKey]) : 0,
      };
    }) || [];

  // Sort by value descending
  const sortedData = [...transformedData].sort(
    (a, b) => Math.abs(b.value) - Math.abs(a.value)
  );
  const total = sortedData.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <Card className="w-full h-full flex flex-col shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && (
          <CardDescription className="text-xs">{description}</CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex-1 min-h-0 overflow-auto p-4">
        <Table>
          {description && <TableCaption>{description}</TableCaption>}
          <TableHeader>
            <TableRow>
              <TableHead className="w-[60%]">{labelHeader}</TableHead>
              <TableHead className="text-right">{valueHeader}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedData.map((row, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{row.label}</TableCell>
                <TableCell className="text-right">
                  {formatKRWShort(row.value)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell>Total</TableCell>
              <TableCell className="text-right">
                {formatKRWShort(total)}
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </CardContent>
    </Card>
  );
}

// Simple Bar Chart Adapter (for single value bar charts)
export function SimpleBarChartAdapter({
  data,
  title,
  description,
  xLabel,
  yLabel,
}: {
  data: Array<{ label: string; value: number }>;
  title: string;
  description?: string;
  xLabel?: string;
  yLabel?: string;
}) {
  const chartConfig = {
    value: {
      label: yLabel || "Amount",
      color: "#347433",
    },
  } satisfies ChartConfig;

  return (
    <Card className="w-full h-full flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && (
          <CardDescription className="text-xs">{description}</CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-4">
        <ChartContainer config={chartConfig} className="w-full h-full">
          <BarChart
            accessibilityLayer
            data={data}
            margin={{ top: 16, right: 24, bottom: 56, left: 64 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            >
              {xLabel && (
                <Label
                  value={xLabel}
                  position="insideBottom"
                  offset={-24}
                  style={{ textAnchor: "middle", fontSize: "14px" }}
                />
              )}
            </XAxis>
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              domain={[0, (dataMax: number) => dataMax * 1.1]}
              allowDataOverflow={false}
              tickFormatter={(v: number) => formatKRWShort(v)}
            >
              {yLabel && (
                <Label
                  value={yLabel}
                  angle={-90}
                  position="insideLeft"
                  offset={-24}
                  style={{ textAnchor: "middle", fontSize: "14px" }}
                />
              )}
            </YAxis>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="value" fill="#347433" radius={8}>
              <LabelList
                dataKey="value"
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

// Multiple Bar Chart Adapter for Purchase Amount
export function MultipleBarPurchaseAdapter({
  data,
  title,
  description,
  xLabel,
  yLabel,
}: {
  data: MultipleBarDataItem[];
  title: string;
  description?: string;
  xLabel?: string;
  yLabel?: string;
}) {
  const chartConfig = {
    purchase_amount: {
      label: "Purchase Amount",
      color: "#347433",
    },
  } satisfies ChartConfig;

  return (
    <Card className="w-full h-full flex flex-col shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && (
          <CardDescription className="text-xs">{description}</CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-4">
        <ChartContainer config={chartConfig} className="w-full h-full">
          <BarChart
            accessibilityLayer
            data={data}
            margin={{ top: 16, right: 24, bottom: 56, left: 64 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            >
              {xLabel && (
                <Label
                  value={xLabel}
                  position="insideBottom"
                  offset={-24}
                  style={{ textAnchor: "middle", fontSize: "14px" }}
                />
              )}
            </XAxis>
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              domain={[0, (dataMax: number) => dataMax * 1.1]}
              allowDataOverflow={false}
              tickFormatter={(v: number) => formatKRWShort(v)}
            >
              {yLabel && (
                <Label
                  value={yLabel}
                  angle={-90}
                  position="insideLeft"
                  offset={-24}
                  style={{ textAnchor: "middle", fontSize: "14px" }}
                />
              )}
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

// Multiple Bar Chart Adapter for Usage Profit/Loss
export function MultipleBarUsageAdapter({
  data,
  title,
  description,
  xLabel,
  yLabel,
}: {
  data: UsageProfitLossDataItem[] | Array<{ label: string; value: number }>;
  title: string;
  description?: string;
  xLabel?: string;
  yLabel?: string;
}) {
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

  // Check if data has net_profit/net_loss or needs transformation
  const hasNetProfitLoss =
    data?.[0]?.hasOwnProperty("net_profit") ||
    data?.[0]?.hasOwnProperty("net_loss");

  // Transform data if needed - combine net_profit and net_loss into a single value
  const transformedData = hasNetProfitLoss
    ? data.map((item) => {
        const itemRecord = item as Record<string, unknown>;
        return {
          label: itemRecord.label,
          value:
            ((itemRecord.net_profit as number) || 0) -
            ((itemRecord.net_loss as number) || 0),
          net_profit: (itemRecord.net_profit as number) || 0,
          net_loss: (itemRecord.net_loss as number) || 0,
        };
      })
    : data.map((item) => {
        const itemRecord = item as Record<string, unknown>;
        return {
          label: itemRecord.label,
          value: (itemRecord.value as number) || 0,
        };
      });

  return (
    <Card className="w-full h-full flex flex-col shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && (
          <CardDescription className="text-xs">{description}</CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-4">
        <ChartContainer config={chartConfig} className="w-full h-full">
          <BarChart
            accessibilityLayer
            data={transformedData}
            margin={{ top: 20, right: 30, left: 60, bottom: 60 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              angle={-45}
              textAnchor="end"
              height={100}
            >
              {xLabel && (
                <Label
                  value={xLabel}
                  position="insideBottom"
                  offset={-30}
                  style={{ textAnchor: "middle", fontSize: "14px" }}
                />
              )}
            </XAxis>
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(v: number) => formatKRWShort(v)}
            >
              {yLabel && (
                <Label
                  value={yLabel}
                  angle={-90}
                  position="insideLeft"
                  offset={-30}
                  style={{ textAnchor: "middle", fontSize: "14px" }}
                />
              )}
            </YAxis>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" />}
            />
            <Bar dataKey="value" radius={4}>
              {transformedData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.value >= 0 ? "#347433" : "#B22222"}
                />
              ))}
              <LabelList
                dataKey="value"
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

// Multiple Bar Chart Adapter for Settlement vs Receivables
export function MultipleBarSettlementAdapter({
  data,
  title,
  description,
  xLabel,
  yLabel,
}: {
  data: SettlementReceivablesItem[];
  title: string;
  description?: string;
  xLabel?: string;
  yLabel?: string;
}) {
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

  // Transform data - assuming even indices are settled, odd are receivables
  // Or if the data has these fields already, use them
  const transformedData = data.map((item) => ({
    label: item.label,
    settled: item.settled || 0,
    receivables: item.receivables || 0,
  }));

  return (
    <Card className="w-full h-full flex flex-col shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && (
          <CardDescription className="text-xs">{description}</CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-4">
        <ChartContainer config={chartConfig} className="w-full h-full">
          <BarChart
            accessibilityLayer
            data={transformedData}
            margin={{ top: 20, right: 30, left: 40, bottom: 0 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(v: string) => formatDateLabel(v)}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              domain={[0, (dataMax: number) => dataMax * 1.1]}
              allowDataOverflow={false}
              tickFormatter={(v: number) => formatKRWShort(v)}
            >
              {yLabel && (
                <Label
                  value={yLabel || "Amount (₩)"}
                  angle={-90}
                  position="insideLeft"
                  offset={-30}
                  style={{ textAnchor: "middle", fontSize: "14px" }}
                />
              )}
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
