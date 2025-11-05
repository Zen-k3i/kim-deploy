"use client";
import {
  SaxArrowLeft2Outline,
  SaxExport1Outline,
  SaxSend2Outline,
} from "@meysam213/iconsax-react";
import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";
import ExportPDFButton from "./ExportPDFButton";

interface ReportHeaderProps {
  reportTitle: string;
  onSave?: () => void;
  onPublish?: () => void;
}

export default function ReportHeader({
  reportTitle,
  onSave,
  onPublish,
}: ReportHeaderProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-5 py-6 flex items-center justify-between flex-shrink-0 rounded-t-lg">
      <div className="flex items-center gap-4">
        <Link
          href="/report"
          className="text-gray-900 hover:bg-gray-200 rounded-full p-2 cursor-pointer"
        >
          <SaxArrowLeft2Outline width={40} height={40} className="text-2xl" />
        </Link>
        <h1 className="text-xl font-semibold text-gray-900">{reportTitle}</h1>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="outline" onClick={onSave}>
          Save
        </Button>
        <ExportPDFButton reportTitle={reportTitle} />
        <Button
          variant="default"
          className="cursor-pointer"
          onClick={onPublish}
        >
          Publish
          <SaxSend2Outline width={40} height={40} className="text-xl" />
        </Button>
      </div>
    </div>
  );
}
