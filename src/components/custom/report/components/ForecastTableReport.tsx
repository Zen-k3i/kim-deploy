"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ForecastTableReportProps {
  data: Array<{
    month: string;
    value: string;
    change: string;
    yoy: string;
  }>;
  forecastType: string;
  forecastDateRange: number;
  title?: string;
}

export function ForecastTableReport({
  data,
  forecastType,
  forecastDateRange,
  title,
}: ForecastTableReportProps) {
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
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="pb-3 text-left text-sm font-medium text-primary-500">
                  Month
                </th>
                <th className="pb-3 text-left text-sm font-medium text-primary-500">
                  Forecast value
                </th>
                <th className="pb-3 text-left text-sm font-medium text-primary-500">
                  Percentage Change
                </th>
                <th className="pb-3 text-left text-sm font-medium text-primary-500">
                  YoY Growth
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, index) => (
                <tr key={index} className="border-b last:border-0">
                  <td className="py-3 text-sm text-card-foreground">
                    {row.month}
                  </td>
                  <td className="py-3 text-sm font-medium text-card-foreground">
                    {row.value}
                  </td>
                  <td
                    className={`py-3 text-sm font-medium ${
                      row.change.startsWith("+")
                        ? "text-secondary-700"
                        : "text-destructive"
                    }`}
                  >
                    {row.change}
                  </td>
                  <td
                    className={`py-3 text-sm font-medium ${
                      row.yoy.startsWith("+")
                        ? "text-secondary-700"
                        : "text-destructive"
                    }`}
                  >
                    {row.yoy}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

