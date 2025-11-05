"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ModelPerformanceReportProps {
  confidenceScore?: number;
  riskLevel?: string;
  title?: string;
}

export function ModelPerformanceReport({
  confidenceScore = 95,
  riskLevel = "Low",
  title,
}: ModelPerformanceReportProps) {
  return (
    <Card className="w-full h-full">
      <CardHeader>
        <div>
          <CardTitle>{title || "Model Performance"}</CardTitle>
          <CardDescription className="mt-1 text-xs">
            Risk and Confidence
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-3 w-1 rounded-full bg-[#407BFF]" />
              <span className="text-sm">Confidence Scores</span>
            </div>
            <span className="text-sm font-semibold text-[#407BFF]">
              {confidenceScore}%
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-3 w-1 rounded-full bg-orange-400" />
              <span className="text-sm">Risk Level</span>
            </div>
            <span className="text-sm font-semibold text-orange-400">
              {riskLevel}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

