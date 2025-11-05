"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle2, PlusCircleIcon } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { formatMonthLabel } from "@/utils/formatValue";

interface ForecastChartProps {
  data: Array<{
    month: string;
    value: number;
    upper: number;
    lower: number;
  }>;
  isStored: boolean;
  onStore: () => void;
  forecastType: string;
  forecastDateRange: number;
}

export function ForecastChart({
  data,
  isStored,
  onStore,
  forecastType,
  forecastDateRange,
}: ForecastChartProps) {
  return (
    <Card className="col-span-2">
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardTitle>
            {forecastType.charAt(0).toUpperCase() + forecastType.slice(1)}{" "}
            Forecast
          </CardTitle>
          <CardDescription className="mt-1 text-xs">
            Prediction {forecastType} for {forecastDateRange} months above
          </CardDescription>
        </div>
        {isStored ? (
          <Button
            size="sm"
            variant="secondary"
            className="text-white cursor-default"
          >
            <CheckCircle2 className="mr-1 h-4 w-4" />
            Stored
          </Button>
        ) : (
          <Button
            size="sm"
            className="rounded-lg bg-primary-500 shadow-sm hover:bg-primary-500/90"
            onClick={onStore}
          >
            <PlusCircleIcon size={16} /> Store Visual
          </Button>
        )}
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#407BFF" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#407BFF" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12 }}
              tickLine={false}
              tickFormatter={formatMonthLabel}
            />
            <YAxis
              tick={{ fontSize: 12 }}
              tickLine={false}
              tickFormatter={(value) => `${value / 1000000}M`}
            />
            <Tooltip
              formatter={(value: number) => `₩${value.toLocaleString()}`}
              labelFormatter={(label) => formatMonthLabel(String(label))}
              contentStyle={{
                backgroundColor: "#1f2937",
                border: "none",
                borderRadius: "8px",
                color: "white",
              }}
            />
            <Area
              type="monotone"
              dataKey="upper"
              stroke="none"
              fill="#407BFF"
              fillOpacity={0.1}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#407BFF"
              strokeWidth={2}
              fill="url(#colorValue)"
            />
            <Area type="monotone" dataKey="lower" stroke="none" fill="white" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
