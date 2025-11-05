"use client";
import * as React from "react";

interface TypewriterTextProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
}

export function TypewriterText({
  text,
  speed = 15, // Faster default speed, closer to ChatGPT feel
  onComplete,
}: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = React.useState("");
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isComplete, setIsComplete] = React.useState(false);

  // Split text into characters for more natural typing feel
  const characters = React.useMemo(() => {
    return text.split("");
  }, [text]);

  React.useEffect(() => {
    if (currentIndex < characters.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + characters[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, speed);

      return () => clearTimeout(timeout);
    } else if (!isComplete) {
      setIsComplete(true);
      if (onComplete) {
        onComplete();
      }
    }
  }, [currentIndex, characters, speed, onComplete, isComplete]);

  React.useEffect(() => {
    // Reset when text changes - start immediately
    setDisplayedText("");
    setCurrentIndex(0);
    setIsComplete(false);
  }, [text]);

  return (
    <span className="whitespace-pre-wrap">
      {displayedText}
      {!isComplete && (
        <span className="animate-pulse text-blue-500 ml-0.5 font-bold">|</span>
      )}
    </span>
  );
}
