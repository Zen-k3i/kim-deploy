"use client";

import React from "react";
import ReportHeader from "./ReportHeader";
import { useVisualBoard } from "@/contexts/VisualBoardContext";
import { toastConfig } from "@/components/toast/toastConfig";
import { useRouter } from "next/navigation";

export default function ReportHeaderClient({
  reportTitle,
}: {
  reportTitle: string;
}) {
  const { boardVisuals, reportId } = useVisualBoard();
  const router = useRouter();

  const handleSave = () => {
    const layout = boardVisuals.map((v) => ({
      id: v.id,
      title: v.title,
      pageIndex: (v.apiVisual?.pageIndex as number | undefined) ?? 0,
      position: v.position,
    }));

    // eslint-disable-next-line no-console
    console.log("Simulated save - current layout:", layout);
    toastConfig.success("Layout saved", {
      description: (
        <span className="!text-gray-400 font-medium">
          Current visual positions have been logged to the console.
        </span>
      ),
    });
  };

  const handlePublish = () => {
    try {
      const id = reportId || "unknown";
      // Derive pages from visuals' pageIndex
      const maxPageIndex = boardVisuals.reduce(
        (max, v) =>
          Math.max(max, (v.apiVisual?.pageIndex as number | undefined) ?? 0),
        0
      );
      const pages = Array.from({ length: maxPageIndex + 1 }, (_, i) => ({
        pageIndex: i,
        page_name: `Page ${i + 1}`,
      }));

      const published = {
        title: reportTitle,
        pages,
        visuals: boardVisuals.map((v) => ({
          id: v.id,
          type: v.type,
          title: v.title,
          description: (v as any).description,
          content: (v as any).content,
          chartData: (v as any).chartData,
          apiVisual: v.apiVisual,
          position: v.position,
          pageIndex: (v.apiVisual?.pageIndex as number | undefined) ?? 0,
        })),
        updatedAt: Date.now(),
      };

      localStorage.setItem(`published-report:${id}`, JSON.stringify(published));

      // Default to page 1 on publish
      router.push(`/report/shared/${id}/1`);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error("Error during publish", e);
      toastConfig.error("Failed to publish", {
        description: (
          <span className="!text-gray-400 font-medium">Please try again.</span>
        ),
      });
    }
  };

  return (
    <ReportHeader
      reportTitle={reportTitle}
      onSave={handleSave}
      onPublish={handlePublish}
    />
  );
}
