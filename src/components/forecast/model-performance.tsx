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

interface ModelPerformanceProps {
  confidenceScore?: number;
  riskLevel?: string;
  isStored: boolean;
  onStore: () => void;
}

export function ModelPerformance({
  confidenceScore = 95,
  riskLevel = "Low",
  isStored,
  onStore,
}: ModelPerformanceProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardTitle>Model Performance</CardTitle>
          <CardDescription className="mt-1 text-xs">
            Risk and Confidence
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
