"use client";

import React from "react";
import VisualBoard from "@/components/custom/report/VisualBoard";
import { useVisualBoard } from "@/contexts/VisualBoardContext";
import { toastConfig } from "@/components/toast/toastConfig";
import { ReportData } from "@/types/chart";
import { Button } from "@/components/ui/button";

export default function ReportClient({
  reportData,
}: {
  reportData: ReportData;
}) {
  // Save handled in header; no local save button here.

  return (
    <div className="w-full bg-white rounded-b-lg h-content">
      <VisualBoard reportData={reportData} />
    </div>
  );
}
