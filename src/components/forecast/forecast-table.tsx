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
import { formatMonthLabel } from "@/utils/formatValue";

interface ForecastTableProps {
  data: Array<{
    month: string;
    value: string;
    change: string;
    yoy: string;
  }>;
  isStored: boolean;
  onStore: () => void;
  forecastType: string;
  forecastDateRange: number;
}

export function ForecastTable({
  data,
  isStored,
  onStore,
  forecastType,
  forecastDateRange,
}: ForecastTableProps) {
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
        <div className="overflow-x-auto">
          <div className="max-h-[280px] overflow-y-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="pb-3 text-left text-sm font-bold text-primary-500">
                    Month
                  </th>
                  <th className="pb-3 text-left text-sm font-bold text-primary-500">
                    Forecast value
                  </th>
                  <th className="pb-3 text-left text-sm font-bold text-primary-500">
                    Percentage Change
                  </th>
                  <th className="pb-3 text-left text-sm font-bold text-primary-500">
                    YoY Growth
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.map((row, index) => (
                  <tr key={index} className="border-b hover:bg-gray-100">
                    <td className="py-3 text-sm text-card-foreground">
                      {formatMonthLabel(row.month)}
                    </td>
                    <td className="py-3 text-sm font-medium text-card-foreground">
                      {row.value}
                    </td>
                    <td
                      className={`py-3 text-sm font-medium ${(() => {
                        const v = (row.change || "").trim();
                        if (!v || v === "—") return "text-muted-foreground";
                        return v.startsWith("+")
                          ? "text-secondary-700"
                          : "text-destructive";
                      })()}`}
                    >
                      {row.change}
                    </td>
                    <td
                      className={`py-3 text-sm font-medium ${(() => {
                        const v = (row.yoy || "").trim();
                        if (!v || v === "—") return "text-muted-foreground";
                        return v.startsWith("+")
                          ? "text-secondary-700"
                          : "text-destructive";
                      })()}`}
                    >
                      {row.yoy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
