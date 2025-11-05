"use client";
import * as React from "react";

export function FollowUpQuestions({
  questions,
  variant = "compact",
  onSelect,
  allowInteraction,
}: {
  questions: string[] | null;
  variant?: "compact" | "boxed";
  onSelect?: (q: string) => void;
  allowInteraction?: boolean;
}) {
  if (!questions || questions.length === 0) {
    return <div className="text-center py-2 text-gray-400 text-p2"></div>;
  }

  if (variant === "boxed") {
    return (
      <div className="pl-4 py-3 rounded-md">
        <div className="flex items-center gap-2 mb-3">
          <img src="/Emoji.svg" alt="Question icon" className="w-5 h-5" />
          <span className="text-s2 font-bold text-muted-foreground">
            Suggested Questions
          </span>
        </div>
        <div className="flex flex-row justify-between gap-3 w-full">
          {questions.map((question, index) => (
            <button
              key={index}
              className="w-full px-4 py-3 rounded-md border border-primary-200 bg-white hover:bg-primary-50 hover:border-primary-300 transition-all duration-200 text-sm text-foreground hover:text-primary-700 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-200"
              onClick={() => onSelect?.(question)}
            >
              <div className="flex items-start gap-2 w-full">
                <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-p2">{question}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="pl-1 py-1">
      <div className="flex items-center gap-2 mb-3">
        <img src="/Emoji.svg" alt="Question icon" className="w-4 h-4" />
        <span className="text-base font-semibold text-muted-foreground">
          Suggested Questions
        </span>
      </div>
      <div className="flex flex-row gap-3 w-full">
        {questions.map((question, index) => (
          <button
            key={index}
            className="w-full px-4 py-3 rounded-md border border-primary-200 bg-white hover:bg-primary-100/20 hover:border-primary-300 transition-all duration-200 text-sm text-foreground hover:text-primary-700 text-left shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary-200"
            onClick={() => onSelect?.(question)}
          >
            <div className="flex items-start gap-2 w-full">
              <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-p2">{question}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
