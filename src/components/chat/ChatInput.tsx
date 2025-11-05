"use client";
import * as React from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Input } from "../ui/input";

export function ChatInput({
  action,
  onMessageSubmit,
  onError,
  isSubmitting = false,
  submitExternally = false,
}: {
  action: (
    formData: FormData
  ) => Promise<{ error: string | null; sessionId: string | null } | void>;
  onMessageSubmit?: (message: string) => void;
  onError?: (error: string) => void;
  isSubmitting?: boolean;
  submitExternally?: boolean;
}) {
  const formRef = React.useRef<HTMLFormElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [value, setValue] = React.useState("");

  // Keep input focused on mount and when submission finishes
  React.useEffect(() => {
    if (!isSubmitting) {
      inputRef.current?.focus();
    }
  }, [isSubmitting]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); // Prevent default form submission

    const form = e.currentTarget;
    const formData = new FormData(form);
    const message = String(formData.get("prompt") || "").trim();

    if (!message) return;
    console.log("message: ", message);

    // Immediately notify parent component about the message for instant feedback
    if (onMessageSubmit) {
      onMessageSubmit(message);
    }

    // Clear the form immediately
    form.reset();
    inputRef.current?.focus();
    setValue("");

    // If parent handles submission (session view), skip internal action call
    if (submitExternally) {
      return;
    }

    // Call the server action in the background
    try {
      const result = await action(formData);
      // Handle the result - check if it's an error response
      if (
        result &&
        typeof result === "object" &&
        "error" in result &&
        result.error
      ) {
        if (onError) {
          onError(result.error);
        }
      } else if (
        result &&
        typeof result === "object" &&
        "sessionId" in result &&
        result.sessionId
      ) {
        if (result.sessionId) {
          // Store message in sessionStorage for clean URL (like ChatGPT)
          sessionStorage.setItem(
            `initialQuestion_${result.sessionId}`,
            message
          );
          // Navigate client-side (no full reload)
          router.push(`/chat/${result.sessionId}`);
          // Refresh server components to update sidebar with new session
          router.refresh();
        }
      }
    } catch (error) {
      if (onError && error instanceof Error) {
        onError(error.message);
      } else if (onError) {
        onError("Failed to create chat. Please try again.");
      }
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="mx-auto max-w-full px-5.5 mt-4"
    >
      <div
        onClick={() => inputRef.current?.focus()}
        className="flex items-center gap-2"
      >
        <Input
          name="prompt"
          type="text"
          autoComplete="off"
          autoFocus
          ref={inputRef}
          placeholder="Ask something..."
          className=" bg-transparent p-6 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:placeholder:text-gray-300"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={isSubmitting}
        />

        <Button
          type="submit"
          size="icon"
          disabled={isSubmitting || value.trim().length === 0}
          className="p-6"
        >
          {isSubmitting ? (
            <Loader2 className="!h-7 !w-7 animate-spin" />
          ) : (
            <ArrowRight className="!h-7 !w-7" />
          )}
        </Button>
      </div>
    </form>
  );
}
