"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  PlusCircleIcon,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

interface TrendDirectionProps {
  trendPercentage?: string;
  trendDescription?: string;
  direction?: string;
  isStored: boolean;
  onStore: () => void;
}

export function TrendDirection({
  trendPercentage = "+18.7%",
  trendDescription = "Positive upward trend with 18.7% growth indicates strong market demand and favorable conditions.",
  direction = "Increase",
  isStored,
  onStore,
}: TrendDirectionProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardTitle>Trend Direction</CardTitle>
          <CardDescription className="mt-1 text-xs">
            {direction}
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
              direction === "Increase" ? "text-primary-500" : "text-destructive"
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
