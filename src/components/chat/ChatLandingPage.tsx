"use client";
import { Hero } from "@/components/landing-chat/Hero";
import { ChatInput } from "@/components/chat/ChatInput";
import { createSessionWithMessage } from "@/actions/chat/Chat-actions";
import { useState, useEffect } from "react";

export default function ChatLandingPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleMessageSubmit(message: string) {
    setIsSubmitting(true);
    setError(null);
  }

  function handleError(errorMessage: string) {
    setError(errorMessage);
    setIsSubmitting(false);
  }

  // Reset loading state after a delay (in case redirect doesn't happen)
  useEffect(() => {
    if (isSubmitting) {
      const timer = setTimeout(() => {
        setIsSubmitting(false);
        setError("Failed to create chat. Please try again.");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isSubmitting]);

  return (
    <>
      <Hero onError={handleError} />
      {error && (
        <div className="mx-auto max-w-4xl px-4">
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        </div>
      )}
      <div className="mx-auto max-w-4xl">
        <ChatInput
          action={createSessionWithMessage}
          onMessageSubmit={handleMessageSubmit}
          onError={handleError}
          isSubmitting={isSubmitting}
        />
      </div>
    </>
  );
}
