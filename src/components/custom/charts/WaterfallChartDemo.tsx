"use client";

import React, { useMemo } from 'react';
import { formatDashboardValue, formatDashboardValueWithCurrency, formatDashboardValueWithCurrencyOriginal } from "@/utils/formatValue";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
} from '@/components/ui/chart';

// Mock data
const rawData = {
  revenue: 200000,
  loss: 80000,
  tax: 50000,
};

// Calculate net profit
const netProfit = rawData.revenue - rawData.loss - rawData.tax;

// Prepare data for waterfall chart
const prepareWaterfallData = () => {
  const data = [];
  
  // Revenue bar (starts from 0)
  data.push({
    name: 'Revenue',
    value: rawData.revenue,
    start: 0,
    end: rawData.revenue,
    display: rawData.revenue,
    color: '#4F7CFF',
  });
  
  // Loss bar (starts from revenue, goes down)
  data.push({
    name: 'Loss',
    value: rawData.loss,
    start: rawData.revenue - rawData.loss,
    end: rawData.revenue,
    display: rawData.loss,
    color: '#F94449',
  });
  
  // Tax bar (starts from revenue - loss, goes down)
  data.push({
    name: 'Tax',
    value: rawData.tax,
    start: rawData.revenue - rawData.loss - rawData.tax,
    end: rawData.revenue - rawData.loss,
    display: rawData.tax,
    color: '#8B5CF6',
  });
  
  // Net Profit bar (starts from 0, reaches to revenue - loss - tax)
  data.push({
    name: 'Net Profit',
    value: netProfit,
    start: 0,
    end: netProfit,
    display: netProfit,
    color: '#22A872',
  });
  
  return data;
};

const chartConfig = {
  value: {
    label: 'Value',
  },
} satisfies ChartConfig;

// Helper function to format values - now uses shared utility
const formatValue = (value: number): string => {
  return formatDashboardValueWithCurrency(value);
};

// Custom bar shape with connectors
type WaterfallDataItem = {
  name?: string;
  value?: number;
  start?: number;
  end?: number;
  display?: number;
  color?: string;
};

const WaterfallBarShape = (props: { x?: number; y?: number; width?: number; height?: number; payload?: WaterfallDataItem; fill?: string; allData?: WaterfallDataItem[] }) => {
  const { x, y, width, height, payload, fill } = props;
  
  // Access the full data array from the chart context
  const allData = props.allData || [];
  const currentIndex = allData.findIndex((d: WaterfallDataItem) => d.name === payload?.name);
  
  // Calculate connector positions
  const connectors: React.ReactElement[] = [];
  
  if (currentIndex >= 0 && currentIndex < allData.length - 1) {
    const currentBar = allData[currentIndex];
    
    // Get the first bar (Revenue) to calculate the scale
    // Revenue bar goes from 0 to revenue value, which maps to the full chart height
    const revenueBar = allData[0];
    const maxValue = revenueBar?.end ?? 0; // Revenue value is the max
    
    // Calculate the scale: how many pixels per unit value
    // Revenue bar: starts at y + height (bottom, value 0) and ends at y (top, value maxValue)
    // So: chartHeight = height of Revenue bar = difference between 0 and maxValue in pixels
    // We need to find the Revenue bar's height from all bars
    // For now, we'll calculate based on current bar's position
    
    // Find the Revenue bar props to get its dimensions
    // Actually, we can infer: Revenue bar bottom is at y + height (for the stacked position)
    // But we need the actual Revenue bar's y position
    // Let's use a simpler approach: use the value-to-pixel ratio from the data
    
    // Calculate connector Y position based on data values
    let connectorValue: number;
    
    if (currentIndex === 0) {
      // First connector: from top of Revenue (revenue value) to top of Loss (also revenue value)
      connectorValue = currentBar?.end ?? 0; // Both are at revenue value
    } else {
      // Other connectors: from bottom of current bar to top of next bar
      // Bottom of current bar = currentBar.start
      connectorValue = currentBar?.start ?? 0;
    }
    
    // Convert value to Y coordinate
    // We need the chart's Y scale. Since Revenue bar represents the full range,
    // and it's the first bar, we can calculate the scale from it
    // Revenue: value 0 (bottom) to maxValue (top)
    // In stacked bars: Revenue bar's bottom is at baseValue + 0, top is at baseValue + maxValue
    // But visually: Revenue bottom = y + height, Revenue top = y (if it's the first bar)
    
    // Actually, in Recharts stacked bars, the y position is calculated from the top
    // For Revenue: y corresponds to the top (maxValue), y+height corresponds to bottom (0)
    // So: connectorY = y + height - (connectorValue / maxValue) * height
    // But we need Revenue bar's height...
    
    // Simpler: use the first bar's dimensions passed via props if available
    // For now, let's use relative positioning based on current bar
    if (!y || !height || !width || !x) {
      return <rect x={x ?? 0} y={y ?? 0} width={width ?? 0} height={height ?? 0} fill={fill} />;
    }
    
    let connectorY: number;
    
    if (currentIndex === 0) {
      // First connector: at top of Revenue bar
      connectorY = y;
    } else {
      // Other connectors: at bottom of current bar
      connectorY = y + height;
    }
    
    // Calculate connector X positions
    // Start from the center of current bar to make it visibly touch the bar
    const startX = x + width; // Center of current bar
    // Calculate gap width (approximately 20% of bar width based on barCategoryGap)
    const gapWidth = width * 0.25;
    // Calculate next bar position
    const nextBarX = x + width + gapWidth;
    // End at the center of next bar to make it visibly touch the next bar
    const endX = nextBarX + width * 0.5;
    
    // Draw horizontal connector line that touches both bars
    connectors.push(
      <path
        key={`connector-${currentIndex}`}
        d={`M ${startX} ${connectorY} L ${endX} ${connectorY}`}
        stroke="#93c5fd"
        strokeWidth={2}
        strokeDasharray="4 4"
        fill="none"
      />
    );
  }
  
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={fill}
        rx={8}
        ry={8}
        className="transition-opacity duration-200 hover:opacity-80"
      />
      {connectors}
    </g>
  );
};

const WaterfallChart: React.FC = React.memo(() => {
  const data = useMemo(() => prepareWaterfallData(), []);
  
  return (
    <Card className="w-full shadow-none border-0 min-h-[350px] h-full flex flex-col">
      <CardHeader>
        <CardTitle className="text-h5 !text-primary-900">
          Profit Composition
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col min-h-0">
        <ChartContainer id="waterfall-chart" config={chartConfig} className="h-[350px] w-full flex-shrink-0 -mx-8">
          <BarChart
            data={data}
            margin={{ top: 20, right: 20, left: 45, bottom: 20 }}
            barCategoryGap="20%"
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis 
              dataKey="name"
              tickLine={false}
              tickMargin={13}
              axisLine={false}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 13 }}
            />
            <YAxis
              tickFormatter={(value) => `₩ ${formatDashboardValue(value)}`}
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 13 }}
              width={100}
              interval={0}
            />
            <ChartTooltip
              cursor={false}
              content={({ active, payload }) => {
                if (!active || !payload || !payload[0]) return null;
                const payloadData = payload[0].payload as typeof data[0];
                return (
                  <div className="rounded-lg border bg-background p-2 shadow-sm">
                    <div className="grid gap-2">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-sm text-muted-foreground">{payloadData.name}</span>
                        <span className="font-mono text-sm font-medium">
                          {formatDashboardValueWithCurrencyOriginal(payloadData.display)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              }}
            />
            
            {/* Invisible bar to position the visible bars */}
            <Bar dataKey="start" stackId="a" fill="transparent" isAnimationActive={false} />
            
            {/* Visible bars with connectors */}
            <Bar 
              dataKey="value" 
              stackId="a" 
              maxBarSize={150}
              shape={(props: unknown) => <WaterfallBarShape {...(props as { x?: number; y?: number; width?: number; height?: number; payload?: WaterfallDataItem; fill?: string })} allData={data} />}
              isAnimationActive={false}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
        <p className="mt-4 text-left text-[13px] text-muted-foreground">
          June 2025
        </p>
      </CardContent>
    </Card>
  );
});

WaterfallChart.displayName = 'WaterfallChart';

export default WaterfallChart;
