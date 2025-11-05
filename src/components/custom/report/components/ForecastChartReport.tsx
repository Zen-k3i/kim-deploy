"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface ForecastChartReportProps {
  data: Array<{
    month: string;
    value: number;
    upper: number;
    lower: number;
  }>;
  forecastType: string;
  forecastDateRange: number;
  title?: string;
}

export function ForecastChartReport({
  data,
  forecastType,
  forecastDateRange,
  title,
}: ForecastChartReportProps) {
  return (
    <Card className="w-full h-full">
      <CardHeader>
        <div>
          <CardTitle>
            {title ||
              `${forecastType.charAt(0).toUpperCase() + forecastType.slice(1)} Forecast`}
          </CardTitle>
          <CardDescription className="mt-1 text-xs">
            Prediction {forecastType} for {forecastDateRange} months above
          </CardDescription>
        </div>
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
            <XAxis dataKey="month" tick={{ fontSize: 12 }} tickLine={false} />
            <YAxis
              tick={{ fontSize: 12 }}
              tickLine={false}
              tickFormatter={(value) => `${value / 1000000}M`}
            />
            <Tooltip
              formatter={(value: number) => `₩${value.toLocaleString()}`}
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

