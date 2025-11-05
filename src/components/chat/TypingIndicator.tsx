"use client";
import * as React from "react";
import NextImage from "next/image";
import { cn } from "@/lib/utils";

export function TypingIndicator({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex gap-4 justify-start animate-in fade-in duration-300",
        className
      )}
    >
      <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-white to-blue-100 shadow-lg flex items-center justify-center">
        <NextImage src="/Emoji.svg" alt="AI" width={25} height={25} />
      </div>
      <div className="max-w-[85%] rounded-2xl px-5 py-4 bg-white border border-gray-100 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="flex space-x-1">
            <div className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-indigo-200 via-purple-200/90 to-pink-100 animate-bounce [animation-delay:-0.3s] [animation-duration:1.2s]"></div>
            <div className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-indigo-200 via-purple-200/90 to-pink-100 animate-bounce [animation-delay:-0.15s] [animation-duration:1.2s]"></div>
            <div className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-indigo-200 via-purple-200/90 to-pink-100 animate-bounce [animation-duration:1.2s]"></div>
          </div>
          <span className="text-foreground text-sm font-medium">
            AI is thinking...
          </span>
        </div>
      </div>
    </div>
  );
}
