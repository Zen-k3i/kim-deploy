"use client";

import * as React from "react";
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
  Legend,
} from "recharts";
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
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export interface VisualizationData {
  chart_type: "bar" | "line" | "pie" | "table" | null;
  title: string;
  xlabel: string;
  ylabel: string;
  description?: string;
  data?: Array<{ x: string; y: number }>;
  columns?: string[];
  rows?: Array<unknown[]>;
}

interface VisualizationProps {
  viz: VisualizationData | null;
  containerId?: string;
}

// Color palette for charts: use CSS variables from globals.css (primary 300/400/500)
const colorPalette = [
  "var(--color-primary-300)",
  "var(--color-primary-400)",
  "var(--color-primary-500)",
];

const chartConfig = {
  value: {
    label: "Value",
    color: "#407bff",
  },
} satisfies ChartConfig;

export function Visualization({ viz, containerId }: VisualizationProps) {
  if (!viz || !viz.chart_type) {
    return (
      <div className="p-4 text-center text-foreground">
        No visualization available
      </div>
    );
  }

  // Render based on chart type
  switch (viz.chart_type) {
    case "bar":
      return <BarChartViz viz={viz} />;
    case "line":
      return <LineChartViz viz={viz} />;
    case "pie":
      return <PieChartViz viz={viz} />;
    case "table":
      return <TableViz viz={viz} />;
    default:
      return (
        <div className="p-4 text-center text-foreground">
          Unsupported chart type
        </div>
      );
  }
}

// Bar Chart Component
function BarChartViz({
  viz,
  containerId,
}: {
  viz: VisualizationData;
  containerId?: string;
}) {
  if (!viz.data || viz.data.length === 0) {
    return <div className="p-4 text-center">No data available</div>;
  }

  const data = viz.data.map((item) => ({
    name: item.x,
    value: item.y,
  }));

  return (
    <Card className="w-full" data-visualization>
      <CardHeader>
        <CardTitle className="text-p1 text-var(--color-foreground)">
          {viz.title}
        </CardTitle>
        {viz.description && (
          <CardDescription className="text-var(--color-foreground)">
            {viz.description || ""}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <ChartContainer
          id={
            containerId || `viz-${viz.title.replace(/\s+/g, "-").toLowerCase()}`
          }
          config={chartConfig}
          className="h-[400px] w-full"
        >
          <BarChart
            accessibilityLayer
            data={data}
            margin={{ top: 16, right: 24, bottom: 56, left: 64 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="name"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            >
              <Label
                value={viz.xlabel}
                className="text-var(--color-foreground)"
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
              tickFormatter={(v: number) => v.toLocaleString()}
            >
              <Label
                className="text-var(--color-foreground)"
                value={viz.ylabel}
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
            <Bar dataKey="value" fill="#407bff" radius={8}>
              <LabelList
                dataKey="value"
                position="top"
                formatter={(v: number) => v.toLocaleString()}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

// Line Chart Component
function LineChartViz({
  viz,
  containerId,
}: {
  viz: VisualizationData;
  containerId?: string;
}) {
  if (!viz.data || viz.data.length === 0) {
    return <div className="p-4 text-center">No data available</div>;
  }

  const data = viz.data.map((item) => ({
    name: item.x,
    value: item.y,
  }));

  return (
    <Card className="w-full" data-visualization>
      <CardHeader>
        <CardTitle className="text-p1 text-var(--color-foreground)">
          {viz.title}
        </CardTitle>
        {viz.description && (
          <CardDescription className="text-var(--color-foreground)">
            {viz.description || ""}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <ChartContainer
          id={
            containerId || `viz-${viz.title.replace(/\s+/g, "-").toLowerCase()}`
          }
          config={chartConfig}
          className="h-[400px] w-full"
        >
          <LineChart
            accessibilityLayer
            data={data}
            margin={{ top: 20, right: 30, left: 60, bottom: 50 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            >
              <Label
                value={viz.xlabel}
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
              domain={[0, (dataMax: number) => dataMax * 1.2]}
              allowDataOverflow={false}
              tickFormatter={(v: number) => v.toLocaleString()}
            >
              <Label
                value={viz.ylabel}
                angle={-90}
                position="insideLeft"
                offset={-55}
                style={{
                  textAnchor: "middle",
                  fontSize: "14px",
                }}
              />
            </YAxis>
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Line
              dataKey="value"
              type="monotone"
              stroke="#407bff"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 5, fill: "#407bff", stroke: "#407bff" }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

// Pie Chart Component
function PieChartViz({
  viz,
  containerId,
}: {
  viz: VisualizationData;
  containerId?: string;
}) {
  if (!viz.data || viz.data.length === 0) {
    return <div className="p-4 text-center">No data available</div>;
  }

  const data = viz.data.map((item, index) => ({
    name: item.x,
    value: item.y,
    fill: colorPalette[index % colorPalette.length],
  }));

  return (
    <Card className="w-full" data-visualization>
      <CardHeader>
        <CardTitle className="text-p1 text-var(--color-foreground)">
          {viz.title}
        </CardTitle>
        {viz.description && (
          <CardDescription className="text-var(--color-foreground)">
            {viz.description || ""}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <ChartContainer
          id={
            containerId || `viz-${viz.title.replace(/\s+/g, "-").toLowerCase()}`
          }
          config={chartConfig}
          className="h-[400px] w-full"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={120}
              label={({ name, value }) => `${name}: ${value}`}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

// Table Component
function TableViz({ viz }: { viz: VisualizationData }) {
  if (!viz.rows || viz.rows.length === 0 || !viz.columns) {
    return <div className="p-4 text-center">No data available</div>;
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-p1 text-var(--color-foreground)">
          {viz.title}
        </CardTitle>
        {viz.description && (
          <CardDescription className="text-var(--color-foreground)">
            {viz.description || ""}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="text-p1 text-var(--color-foreground)">
        <Table className="text-p1 text-var(--color-foreground)">
          <TableHeader>
            <TableRow>
              {viz.columns.map((col, index) => (
                <TableHead key={index} className="text-p1 font-semibold">
                  {col}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {viz.rows.map((row, rowIndex) => (
              <TableRow key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <TableCell key={cellIndex} className="text-p1">
                    {String(cell)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
