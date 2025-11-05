"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TrendingDown, TrendingUp } from "lucide-react";

interface TrendDirectionReportProps {
  trendPercentage?: string;
  trendDescription?: string;
  direction?: string;
  title?: string;
}

export function TrendDirectionReport({
  trendPercentage = "+18.7%",
  trendDescription = "Positive upward trend with 18.7% growth indicates strong market demand and favorable conditions.",
  direction = "Increase",
  title,
}: TrendDirectionReportProps) {
  return (
    <Card className="w-full h-full">
      <CardHeader>
        <div>
          <CardTitle>{title || "Trend Direction"}</CardTitle>
          <CardDescription className="mt-1 text-xs">{direction}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 mb-3 justify-between">
          {direction === "Increase" && (
            <TrendingUp className="h-8 w-8 text-primary-500" />
          )}
          {direction === "Decrease" && (
            <TrendingDown className="h-8 w-8 text-destructive" />
          )}
          <span
            className={cn(
              "text-2xl font-bold",
              direction === "Increase"
                ? "text-primary-500"
                : "text-destructive"
            )}
          >
            {trendPercentage}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{trendDescription}</p>
      </CardContent>
    </Card>
  );
}

