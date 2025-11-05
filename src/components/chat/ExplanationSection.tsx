"use client";
import * as React from "react";
import { TypewriterText } from "./TypewriterText";
import { formatExplanation } from "./utils/formatExplanation";

export function ExplanationSection({
  text,
  useTypewriter,
  onComplete,
  variant = "explanation",
  allowInteraction,
}: {
  text: string;
  useTypewriter?: boolean;
  onComplete?: () => void;
  variant?: "explanation" | "insight";
  allowInteraction?: boolean;
}) {
  // Call onComplete immediately if not using typewriter
  React.useEffect(() => {
    if (!useTypewriter && onComplete) {
      onComplete();
    }
  }, [useTypewriter, onComplete]);

  if (!text) return null;
  const content = formatExplanation(text);

  return (
    <div className="">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-s2 pl-2 py-2 border-primary-500 border-l-3 font-bold text-primary-600 uppercase tracking-wide">
          Insight
        </span>
      </div>

      {useTypewriter ? (
        <TypewriterText text={content} onComplete={onComplete} speed={15} />
      ) : (
        <div className="whitespace-pre-wrap text-p1">{content}</div>
      )}
    </div>
  );
}
