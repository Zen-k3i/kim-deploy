"use client";
import { Bell, Wand2 } from "lucide-react";

import { suggestionsAsk } from "@/actions/chat/Chat-actions";
import { useState, useTransition } from "react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import userResponse from "@/lib/user.json" assert { type: "json" };
import adminResponse from "@/lib/admin.json" assert { type: "json" };
const suggestions = [
  "What can I ask you to do?",
  "Which one of my projects is performing the best?",
  "What projects should I be concerned about right now?",
  "What is the the month has the most sales?",
];
// displayName will be computed based on role inside the component

export function Hero({ onError }: { onError?: (error: string) => void }) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const router = useRouter();
  const [showTyping, setShowTyping] = useState(false);
  const { isAdmin } = useAuth();

  // Choose profile by role
  const selectedProfile = (isAdmin
    ? (adminResponse as unknown)
    : (userResponse as unknown)) as {
    data?: { first_name?: string; last_name?: string };
  };
  const displayName = (
    `${selectedProfile?.data?.first_name ?? ""} ${
      selectedProfile?.data?.last_name ?? ""
    }`.trim() || "User"
  );

  async function handleSuggestionClick(suggestion: string) {
    startTransition(async () => {
      try {
        const formData = new FormData();
        formData.append("question", suggestion);
        const result = await suggestionsAsk(formData);
        if (result?.error) {
          if (onError) {
            onError(result.error);
          } else {
            toast({
              title: "Session Limit Reached",
              description: result.error,
              variant: "destructive",
            });
          }
        } else if (result?.sessionId) {
          // Store question in sessionStorage for clean URL (like ChatGPT)
          sessionStorage.setItem(
            `initialQuestion_${result.sessionId}`,
            suggestion
          );
          // Navigate client-side (no full reload)
          router.push(`/chat/${result.sessionId}`);
          // Refresh server components to update sidebar with new session
          router.refresh();
        }
      } catch (error) {
        if (onError && error instanceof Error) {
          onError(error.message);
        } else {
          toast({
            title: "Error",
            description:
              error instanceof Error ? error.message : "An error occurred",
            variant: "destructive",
          });
        }
      }
    });
  }

  return (
    <section className="mx-auto max-w-4xl py-16 px-5.5 mb-24 ">
      <div className="text-h1 font-bold leading-tight text-gray-900 ">
        <p>
          Hi there,{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #407BFF 0%, #C084FC 50%, #FF7EB2 100%)",
            }}
          >
            {displayName}
          </span>
        </p>
        <p>
          What would{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #407BFF 0%, #C084FC 50%, #FF7EB2 100%)",
            }}
          >
            like to know today?
          </span>
        </p>
      </div>
      <div className="mt-10">
        <div className="mb-3 flex items-center gap-2 text-sm text-gray-600">
          <Wand2 className="h-4 w-4" />
          <span className="text-muted-foreground text-p1">
            Suggestions on what to ask Our AI
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => handleSuggestionClick(s)}
              disabled={isPending}
              className={`w-full rounded-md bg-white px-4 py-3 text-left text-sm border border-gray-400/25 text-foreground
        transition-all duration-200 ease-in-out
        ${
          isPending
            ? "opacity-50 cursor-pointer"
            : "cursor-pointer hover:-translate-y-0.5 hover:border-primary-100 hover:bg-primary-100/20"
        }
        active:translate-y-0 active:shadow-none
      `}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
