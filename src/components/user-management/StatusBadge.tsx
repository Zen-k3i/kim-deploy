// src/components/user-management/StatusBadge.tsx

import React from "react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "active" | "deactivated";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const isActive = status === "active";

  return (
    <div className="flex items-center justify-start w-full">
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-md text-[12px] font-semibold text-center w-22",
          isActive
            ? "bg-green-50 text-green-700 border border-green-300 py-1.5"
            : "bg-red-50 text-red-500 border border-red-300 py-1.5"
        )}>
        {isActive ? "Active" : "Deactivated"}
      </span>
    </div>
  );
}
