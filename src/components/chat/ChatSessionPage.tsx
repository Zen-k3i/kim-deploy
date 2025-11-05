"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Messages } from "./Messages";
import type { ChatMessage } from "@/types/chat";
import { ChatInput } from "./ChatInput";

type Props = {
  sessionId: string;
  messages: ChatMessage[];
  action: (
    formData: FormData
  ) => Promise<{ error: string | null; sessionId: string | null } | void>;
};

export default function ChatSessionPage({
  sessionId,
  messages,
  action,
}: Props) {
  const router = useRouter();
  const [isWaitingForResponse, setIsWaitingForResponse] = React.useState(false);
  const [localMessages, setLocalMessages] = React.useState<ChatMessage[]>([]);
  const [hasSentInitialQuestion, setHasSentInitialQuestion] =
    React.useState(false);

  const startOptimisticExchange = (userText: string) => {
    const now = new Date().toISOString();
    const userMsg: ChatMessage = {
      id: `local-user-${now}`,
      role: "user",
      content: userText,
      createdAt: now,
    };
    const pendingAssistant: ChatMessage = {
      id: `local-assistant-pending-${now}`,
      role: "assistant",
      content: "",
      createdAt: now,
    };
    setLocalMessages((prev) => [...prev, userMsg, pendingAssistant]);
    setIsWaitingForResponse(true);
  };

  const completeExchange = () => {
    setIsWaitingForResponse(false);
    setLocalMessages([]);
    // Refresh history from server
  };

  const sendPrompt = React.useCallback(
    async (prompt: string) => {
      if (!prompt.trim()) return;
      startOptimisticExchange(prompt);
      const formData = new FormData();
      formData.append("prompt", prompt);

      try {
        await action(formData);
      } finally {
        completeExchange();
      }
    },
    [action]
  );

  // Read initial question from sessionStorage and send it
  // This ensures consistent client-side animations for messages from landing page
  React.useEffect(() => {
    if (
      !hasSentInitialQuestion &&
      !isWaitingForResponse &&
      messages.length === 0
    ) {
      const storageKey = `initialQuestion_${sessionId}`;
      const initialQuestion = sessionStorage.getItem(storageKey);

      if (initialQuestion) {
        // Clear it immediately so it doesn't persist
        sessionStorage.removeItem(storageKey);
        setHasSentInitialQuestion(true);
        sendPrompt(initialQuestion);
      }
    }
  }, [
    sessionId,
    hasSentInitialQuestion,
    isWaitingForResponse,
    messages.length,
    sendPrompt,
  ]);

  const handleInputSubmit = (message: string) => void sendPrompt(message);
  const handleFollowUpQuestion = (question: string) =>
    void sendPrompt(question);

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white">
      <div className="flex-1 overflow-y-auto min-h-0">
        <Messages
          messages={messages}
          localMessages={localMessages}
          isWaitingForResponse={isWaitingForResponse}
          onFollowUpQuestion={handleFollowUpQuestion}
        />
      </div>
      <div className="bg-white/80 backdrop-blur-sm p-6 shrink-0">
        <ChatInput
          action={action}
          onMessageSubmit={handleInputSubmit}
          isSubmitting={isWaitingForResponse}
          submitExternally={true} // session page handles submission externally
        />
      </div>
    </div>
  );
}
