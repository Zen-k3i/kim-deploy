"use client";
import React from "react";
import Link from "next/link";
import { Calendar, MoreVertical } from "lucide-react";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Report {
  report_id: string;
  title: string;
  created_at: string;
}

interface ReportCardProps {
  report: Report;
  onDeleteClick: (e: React.MouseEvent) => void;
  onEditClick: (e: React.MouseEvent) => void;
}

export function ReportCard({
  report,
  onDeleteClick,
  onEditClick,
}: ReportCardProps) {
  return (
    <Link
      href={`/report/${report.report_id}?title=${encodeURIComponent(
        report.title
      )}`}
      className="bg-white rounded-lg shadow-md border border-gray-200 hover:shadow-lg hover:scale-105 hover:border-indigo-300 transition-all duration-300 cursor-pointer group relative overflow-hidden flex flex-col h-64"
    >
      {/* File Icon Container - Top */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 flex items-center justify-center min-h-[140px]">
        <Image
          src="/report/new-file-icon.svg"
          alt={report.title}
          width={92}
          height={100}
          className="object-contain"
        />
      </div>

      {/* Content Container - Bottom */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
              {report.title}
            </h3>
            <DropdownMenu>
              <DropdownMenuTrigger
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                className="p-1.5 rounded-md bg-white text-gray-500 hover:bg-gray-100 cursor-pointer shrink-0"
              >
                <MoreVertical className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuItem
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onEditClick(e);
                  }}
                >
                  Edit title
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-red-600 focus:text-red-700"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onDeleteClick(e);
                  }}
                >
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <Calendar className="w-3 h-3 mr-1.5" />
            <span>{new Date(report.created_at).toLocaleDateString()}</span>
          </div>
        </div>

        {/* Actions moved next to title */}
      </div>
    </Link>
  );
}
