import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardContent,
} from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { formatKRWShort, monthsBetween } from "@/lib/utils";
import { ReportData } from "@/types/chart";
import React from "react";

function KPICard({ data }: { data: ReportData }) {
  const kpiData = data.kpi;
  const months = monthsBetween(data.start_date, data.end_date, "label");

  if (!kpiData) {
    return null;
  }

  const kpiItems = [
    { title: "Total Sales", value: kpiData.total_sales },
    { title: "Total Purchases", value: kpiData.total_purchases },
    { title: "Profit", value: kpiData.profit },
    { title: "Profit Margin", value: kpiData.profit_margin, suffix: "%" },
  ];

  return (
    <div className="w-full h-full">
      <Card className="w-full h-full flex flex-col p-4 gap-3">
        <CardHeader className="p-0">
          <CardTitle>KPIs Summary</CardTitle>
          <CardDescription>{`${months[0]} - ${
            months[months.length - 1]
          }`}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-row gap-4 flex-1 min-h-0 p-0">
          {kpiItems.map((item, index) => (
            <div
              key={index}
              className="w-1/4 flex flex-col gap-2 items-start justify-center p-4 rounded-lg border border-gray-200"
            >
              <h3 className="text-sm font-medium text-muted-foreground">
                {item.title}
              </h3>
              <p className="text-xl font-bold">
                {item.suffix
                  ? `${item.value.toFixed(2)}${item.suffix}`
                  : formatKRWShort(item.value)}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export default KPICard;
