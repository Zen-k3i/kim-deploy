import React from "react";
import { cn } from "@/lib/utils";

interface ProfileSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function ProfileSection({
  title,
  children,
  className,
}: ProfileSectionProps) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
        {title}
      </h2>
      {children}
    </div>
  );
}

