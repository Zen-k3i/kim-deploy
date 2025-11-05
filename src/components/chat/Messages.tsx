"use client";
import * as React from "react";
import { TypingIndicator } from "./TypingIndicator";
import { ChatMessage } from "@/types/chat";
import NextImage from "next/image";
import ProfileAvatar from "@/components/shared/ProfileAvatar";
import userResponse from "@/lib/user.json" assert { type: "json" };
import adminResponse from "@/lib/admin.json" assert { type: "json" };
import { useAuth } from "@/hooks/useAuth";
import { ExplanationSection } from "./ExplanationSection";
import { VisualizationSection } from "./VisualizationSection";
import { FollowUpQuestions } from "./FollowUpQuestions";
import { useSavedVisuals } from "@/contexts/SavedVisualsContext";
import { Visual } from "@/types/visual";
import { toastConfig } from "@/components/toast/toastConfig";

export function Messages({
  messages,
  localMessages = [],
  isWaitingForResponse = false,
  onFollowUpQuestion,
  isRevealing = true,
}: {
  messages: ChatMessage[];
  localMessages?: ChatMessage[];
  isWaitingForResponse?: boolean;
  onFollowUpQuestion?: (question: string) => void;
  isRevealing?: boolean;
}) {
  const { isAdmin } = useAuth();
  const selectedProfile = (
    isAdmin ? (adminResponse as unknown) : (userResponse as unknown)
  ) as {
    data?: {
      profile_image_url?: string;
      first_name?: string;
      last_name?: string;
    };
  };
  const { addSavedVisual, isVisualSaved } = useSavedVisuals();
  const bottomRef = React.useRef<HTMLDivElement | null>(null);
  const [isTyping, setIsTyping] = React.useState(false);
  const [lastAssistantMessageId, setLastAssistantMessageId] = React.useState<
    string | null
  >(null);
  const [pendingMessageId, setPendingMessageId] = React.useState<string | null>(
    null
  );
  const [completedMessages, setCompletedMessages] = React.useState<Set<string>>(
    new Set()
  );

  // Add back the missing state variables
  const [showExportButtons, setShowExportButtons] = React.useState<
    Record<string, boolean>
  >({});
  const [pinnedVisualizations, setPinnedVisualizations] = React.useState<
    Set<string>
  >(new Set());
  const [showPinnedBubble, setShowPinnedBubble] = React.useState<
    Record<string, boolean>
  >({});

  // Track completion states for each section
  const [sectionCompletion, setSectionCompletion] = React.useState<{
    [messageId: string]: {
      insight: boolean;
      visualization: boolean;
    };
  }>({});

  // Refs for auto-scrolling to sections when they unlock
  const vizRefs = React.useRef<Record<string, HTMLDivElement | null>>({});
  const followRefs = React.useRef<Record<string, HTMLDivElement | null>>({});

  const isFirstRender = React.useRef(true);
  const hasInitializedFromStorage = React.useRef(false);
  const lastMessageCountRef = React.useRef(0);
  const lastMessageIdRef = React.useRef<string | null>(null);

  React.useEffect(() => {
    isFirstRender.current = false;
  }, []);

  // Enhanced auto-scroll function
  const scrollToBottom = React.useCallback((force = false, delay = 50) => {
    const scrollContainer = bottomRef.current?.closest(".overflow-y-auto");
    if (!scrollContainer) return;

    // Check if user is near bottom (within 200px) or force scroll
    const isNearBottom =
      scrollContainer.scrollHeight -
        scrollContainer.scrollTop -
        scrollContainer.clientHeight <
      200;

    if (force || isNearBottom) {
      setTimeout(() => {
        scrollContainer.scrollTo({
          top: scrollContainer.scrollHeight,
          behavior: "smooth",
        });
      }, delay);
    }
  }, []);

  // Initialize completed messages and pinned visualizations from sessionStorage on first render
  React.useEffect(() => {
    if (hasInitializedFromStorage.current || typeof window === "undefined")
      return;

    const sessionId = window.location.pathname.split("/").pop() || "";

    // Load completed message IDs from sessionStorage
    const completedKey = `completedMessages_${sessionId}`;
    const completedStored = sessionStorage.getItem(completedKey);
    if (completedStored) {
      try {
        const completedIds = JSON.parse(completedStored) as string[];
        completedIds.forEach((id) => {
          setCompletedMessages((prev) => new Set(prev).add(id));
        });
      } catch (e) {
        // Ignore parse errors
      }
    }

    // Load pinned visualization IDs from sessionStorage
    const pinnedKey = `pinnedVisualizations_${sessionId}`;
    const pinnedStored = sessionStorage.getItem(pinnedKey);
    if (pinnedStored) {
      try {
        const pinnedIds = JSON.parse(pinnedStored) as string[];
        setPinnedVisualizations(new Set(pinnedIds));
      } catch (e) {
        // Ignore parse errors
      }
    }

    hasInitializedFromStorage.current = true;
  }, []);

  // Combine server messages with local messages
  const allMessages = React.useMemo(() => {
    const byId = new Map<string, ChatMessage>();

    for (const msg of messages) {
      byId.set(msg.id, msg);
    }

    for (const msg of localMessages) {
      if (!byId.has(msg.id)) {
        byId.set(msg.id, msg);
      }
    }

    const combined = Array.from(byId.values());
    const sorted = combined.sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );

    return sorted;
  }, [messages, localMessages, isWaitingForResponse]);

  // Auto-scroll when new messages are added
  React.useEffect(() => {
    const currentMessageCount = allMessages.length;
    const lastMessage = allMessages[allMessages.length - 1];
    const lastMessageId = lastMessage?.id || null;

    // Detect new messages
    const hasNewMessages =
      currentMessageCount > lastMessageCountRef.current ||
      (lastMessageId && lastMessageId !== lastMessageIdRef.current);

    if (hasNewMessages && !isFirstRender.current) {
      // Scroll immediately when new message appears
      scrollToBottom(true, 0);

      // Also scroll after a short delay to catch any height changes
      scrollToBottom(true, 150);
    }

    // Update refs
    lastMessageCountRef.current = currentMessageCount;
    lastMessageIdRef.current = lastMessageId;
  }, [allMessages, scrollToBottom]);

  // Auto-scroll when assistant message content updates (during streaming)
  React.useEffect(() => {
    const lastMessage = allMessages[allMessages.length - 1];
    if (
      lastMessage?.role === "assistant" &&
      lastMessage.content &&
      lastMessage.content.length > 0 &&
      !completedMessages.has(lastMessage.id)
    ) {
      // Scroll during typewriter effect
      scrollToBottom(false, 100);
    }
  }, [allMessages, completedMessages, scrollToBottom]);

  React.useEffect(() => {
    const lastMessage = allMessages[allMessages.length - 1];
    if (!lastMessage || lastMessage.role !== "assistant") return;

    // Handle pending/typing state
    if (lastMessage.content === "" && lastMessage.id !== pendingMessageId) {
      setIsTyping(true);
      setPendingMessageId(lastMessage.id);
      // Scroll when typing indicator appears
      scrollToBottom(true, 100);
    } else if (
      lastMessage.content !== "" &&
      lastMessage.id === pendingMessageId &&
      isTyping
    ) {
      setIsTyping(false);
      setPendingMessageId(null);
      setLastAssistantMessageId((prevId) => {
        // Only update if it's a new message
        if (prevId !== lastMessage.id) {
          // Initialize section completion state for this message
          setSectionCompletion((prev) => ({
            ...prev,
            [lastMessage.id]: {
              insight: false,
              visualization: false,
            },
          }));
          // Scroll when assistant message content arrives
          scrollToBottom(true, 150);
        }
        return lastMessage.id;
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allMessages, pendingMessageId, isTyping, scrollToBottom]);

  // Handle initial messages from server-side (suggestions/landing page)
  // Skip animation setup for messages loaded on refresh (they're historical, not new)
  React.useEffect(() => {
    // Only run on first render when messages exist but animation hasn't been set up
    if (
      isFirstRender.current &&
      hasInitializedFromStorage.current &&
      allMessages.length > 0 &&
      !lastAssistantMessageId
    ) {
      const lastMessage = allMessages[allMessages.length - 1];

      // If the latest message is an assistant message with content
      if (lastMessage?.role === "assistant" && lastMessage.content) {
        // Check if this message was already completed (from sessionStorage)
        const wasCompleted = completedMessages.has(lastMessage.id);

        // Determine if this is a refresh scenario: messages loaded from server with no local messages
        const isRefreshScenario =
          messages.length > 0 &&
          localMessages.length === 0 &&
          !isWaitingForResponse;

        if (wasCompleted) {
          // Already completed from sessionStorage - just set the ID without animations
          setLastAssistantMessageId(lastMessage.id);
        } else if (isRefreshScenario) {
          // This is a message loaded from server on refresh - mark as completed immediately to skip animations
          setCompletedMessages((prev) => {
            const newSet = new Set(prev).add(lastMessage.id);

            // Store in sessionStorage
            if (typeof window !== "undefined") {
              const sessionId = window.location.pathname.split("/").pop() || "";
              const storageKey = `completedMessages_${sessionId}`;
              const completed = Array.from(newSet);
              sessionStorage.setItem(storageKey, JSON.stringify(completed));
            }

            return newSet;
          });

          // Mark sections as completed immediately so no animations play
          setSectionCompletion((prev) => ({
            ...prev,
            [lastMessage.id]: {
              insight: true,
              visualization: true,
            },
          }));

          // Set lastAssistantMessageId but don't trigger animations
          setLastAssistantMessageId(lastMessage.id);
        } else {
          // This is a new message (from local state or new server response) - set up animations
          setLastAssistantMessageId(lastMessage.id);

          // Initialize section completion state for animations
          setSectionCompletion((prev) => ({
            ...prev,
            [lastMessage.id]: {
              insight: false,
              visualization: false,
            },
          }));
        }

        // Allow animations to start by setting isFirstRender to false
        // Use a small delay to ensure state updates are processed
        setTimeout(() => {
          isFirstRender.current = false;
        }, 50);
      }
    }
  }, [
    allMessages,
    lastAssistantMessageId,
    completedMessages,
    messages.length,
    localMessages.length,
    isWaitingForResponse,
  ]);

  // Handler for when insight completes
  const handleInsightComplete = (messageId: string) => {
    console.log("Insight completed for message:", messageId);
    setSectionCompletion((prev) => ({
      ...prev,
      [messageId]: {
        ...prev[messageId],
        insight: true,
      },
    }));

    // Save to sessionStorage
    if (typeof window !== "undefined") {
      const sessionId = window.location.pathname.split("/").pop() || "";
      const storageKey = `completedMessages_${sessionId}`;
      setCompletedMessages((prev) => {
        const newSet = new Set(prev).add(messageId);
        const completed = Array.from(newSet);
        sessionStorage.setItem(storageKey, JSON.stringify(completed));
        return newSet;
      });
    }

    // Smooth scroll to visualization container for the latest message
    const last = allMessages[allMessages.length - 1];
    if (last && last.id === messageId) {
      setTimeout(() => {
        vizRefs.current[messageId]?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        // Also ensure we're scrolled to bottom
        scrollToBottom(true, 100);
      }, 50);
    }
  };

  // Handler for when visualization completes
  const handleVisualizationComplete = (messageId: string) => {
    console.log("Visualization completed for message:", messageId);
    setSectionCompletion((prev) => ({
      ...prev,
      [messageId]: {
        ...prev[messageId],
        visualization: true,
      },
    }));
    // Smooth scroll to follow-up questions for the latest message
    const last = allMessages[allMessages.length - 1];
    if (last && last.id === messageId) {
      setTimeout(() => {
        followRefs.current[messageId]?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        // Also ensure we're scrolled to bottom
        scrollToBottom(true, 100);
      }, 50);
    }
  };

  // Helper function to convert visualization data to Visual format (keeps chat-style wrapper appearance)
  const convertToVisual = (
    messageId: string,
    visualizationData: Record<string, unknown>
  ): Visual => {
    const chartType = visualizationData.chart_type as string;
    let visualType: Visual["type"] = "ChartBar";

    // Map chart types to Visual types
    if (chartType === "bar") visualType = "ChartBar";
    else if (chartType === "line") visualType = "ChartLineMultiple";
    else if (chartType === "pie") visualType = "ChartPie";
    else if (chartType === "table") visualType = "Table";

    const visualId = `chat-visual-${messageId}-${Date.now()}`;

    // Keep visualization_data so it renders with chat-style wrapper (ChatStyleVisualItem)
    return {
      id: visualId,
      type: visualType,
      title: (visualizationData.title as string) || "Untitled Visual",
      description: (visualizationData.description as string) || undefined,
      position: { x: 0, y: 0, w: 8, h: 6 },
      isDefault: false,
      apiVisual: {
        visualization_data: visualizationData,
        visualizationData: visualizationData,
      },
    };
  };

  // Handle pin toggle with save functionality
  const handlePinToggle = (
    messageId: string,
    visualizationData: Record<string, unknown> | null
  ) => {
    const wasPinned = pinnedVisualizations.has(messageId);

    if (wasPinned) {
      // Unpin - remove from saved visuals
      setPinnedVisualizations((prev) => {
        const newSet = new Set(prev);
        newSet.delete(messageId);

        // Save to sessionStorage
        if (typeof window !== "undefined") {
          const sessionId = window.location.pathname.split("/").pop() || "";
          const storageKey = `pinnedVisualizations_${sessionId}`;
          const pinnedIds = Array.from(newSet);
          sessionStorage.setItem(storageKey, JSON.stringify(pinnedIds));
        }

        return newSet;
      });
    } else {
      // Pin - save visual
      if (visualizationData) {
        const visual = convertToVisual(messageId, visualizationData);
        addSavedVisual(visual);

        // Show success toast
        toastConfig.success("Visualization saved", {
          description: (
            <span className="!text-gray-400 font-medium">
              {visual.title} has been added to your visual container.
            </span>
          ),
        });
      }

      // Update pinned state
      setPinnedVisualizations((prev) => {
        const newSet = new Set(prev);
        newSet.add(messageId);

        // Save to sessionStorage
        if (typeof window !== "undefined") {
          const sessionId = window.location.pathname.split("/").pop() || "";
          const storageKey = `pinnedVisualizations_${sessionId}`;
          const pinnedIds = Array.from(newSet);
          sessionStorage.setItem(storageKey, JSON.stringify(pinnedIds));
        }

        return newSet;
      });

      // Show pinned bubble
      setShowPinnedBubble((prevB) => ({
        ...prevB,
        [messageId]: true,
      }));
      setTimeout(() => {
        setShowPinnedBubble((prevB) => ({
          ...prevB,
          [messageId]: false,
        }));
      }, 1200);
    }
  };

  // Parse message content to extract different sections
  const parseMessageContent = (content: string) => {
    let insight = "";
    let visualizationData: Record<string, unknown> | null = null;
    let followUpQuestions: string[] | null = null;

    try {
      const parsed = JSON.parse(content);
      insight = parsed?.explanation || parsed?.insight || content;
      visualizationData = parsed?.visualization_data;
      followUpQuestions = parsed?.follow_up_questions || null;

      if (!followUpQuestions || followUpQuestions.length === 0) {
        followUpQuestions = [
          "Can you provide more details about this analysis?",
          "What other insights can you share about this data?",
        ];
      } else {
        followUpQuestions = followUpQuestions.slice(0, 2);
      }
    } catch (error) {
      // If not JSON, use content as insight
      insight = content;
    }

    return {
      insight,
      visualizationData,
      followUpQuestions,
    };
  };

  if (!allMessages.length && !isWaitingForResponse) return null;

  return (
    <div className="max-w-full px-6 py-6 space-y-6 ">
      {allMessages.map((m, i) => {
        if (
          m.role === "assistant" &&
          m.content === "" &&
          isTyping &&
          m.id === pendingMessageId
        ) {
          return (
            <TypingIndicator
              className="flex gap-4 justify-start animate-in fade-in duration-300"
              key={`${m.id}-${i}`}
            />
          );
        }

        const isLatestAssistant =
          m.role === "assistant" && i === allMessages.length - 1;

        // Parse message content
        const { insight, visualizationData, followUpQuestions } =
          parseMessageContent(m.content);

        // Get completion state for this message
        const messageCompletion = sectionCompletion[m.id] || {
          insight: false,
          visualization: false,
        };

        console.log(`Message ${m.id} completion:`, messageCompletion);
        console.log(`Visualization data:`, visualizationData);
        console.log(`Follow-up questions:`, followUpQuestions);

        // Animated AI-style rendering for the latest assistant message
        // Skip animation if message is already completed (loaded on refresh)
        if (
          isLatestAssistant &&
          m.content &&
          isRevealing &&
          !completedMessages.has(m.id) &&
          (!isFirstRender.current ||
            (isFirstRender.current && m.id === lastAssistantMessageId))
        ) {
          return (
            <div
              key={`${m.id}-${i}`}
              className="flex w-full gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 justify-start"
            >
              <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-white to-blue-100 shadow-lg flex items-center justify-center">
                <NextImage src="/Emoji.svg" alt="AI" width={25} height={25} />
              </div>

              <div className="max-w-[85%] text-p1 text-var(--color-foreground) space-y-4">
                {/* Insight Section */}
                {insight && (
                  <ExplanationSection
                    text={insight}
                    useTypewriter={true}
                    onComplete={() => handleInsightComplete(m.id)}
                    variant="insight"
                    allowInteraction={true}
                  />
                )}

                {/* Visualization Section - Only show after insight completes */}
                {visualizationData && messageCompletion.insight && (
                  <div
                    ref={(el) => {
                      vizRefs.current[m.id] = el;
                    }}
                  >
                    <VisualizationSection
                      messageId={m.id}
                      visualizationData={visualizationData}
                      isPinned={pinnedVisualizations.has(m.id)}
                      onTogglePin={() =>
                        handlePinToggle(m.id, visualizationData)
                      }
                      showExportButtons={!!showExportButtons[m.id]}
                      onToggleExportButtons={() =>
                        setShowExportButtons((prev) => ({
                          ...prev,
                          [m.id]: !prev[m.id],
                        }))
                      }
                      onComplete={() => handleVisualizationComplete(m.id)}
                      allowInteraction={true}
                      accent="green"
                    />
                  </div>
                )}

                {/* Follow-up Questions - Only show after visualization completes */}
                {followUpQuestions && messageCompletion.visualization && (
                  <div
                    ref={(el) => {
                      followRefs.current[m.id] = el;
                    }}
                  >
                    <FollowUpQuestions
                      questions={followUpQuestions}
                      variant="compact"
                      onSelect={(q) => onFollowUpQuestion?.(q)}
                      allowInteraction={true}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        }

        return (
          <div
            key={`${m.id}-${i}`}
            className={
              "flex w-full gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 " +
              (m.role === "user" ? "justify-end" : "justify-start")
            }
          >
            {m.role === "assistant" && (
              <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-white to-blue-100 shadow-lg flex items-center justify-center">
                <NextImage src="/Emoji.svg" alt="AI" width={25} height={25} />
              </div>
            )}
            <div
              className={
                m.role === "user"
                  ? "max-w-[75%] rounded-2xl px-5 py-3 text-p1 font-medium bg-muted text-var(--color-foreground)"
                  : "max-w-[85%] text-p1 text-var(--color-foreground)"
              }
            >
              {(() => {
                if (m.role === "user") {
                  return <div className="whitespace-pre-wrap">{m.content}</div>;
                }

                if (m.role === "assistant" && m.content === "") {
                  return null;
                }

                // Parse message content for this specific message
                const { insight, visualizationData, followUpQuestions } =
                  parseMessageContent(m.content);

                // Get completion state for this message
                const messageCompletion = sectionCompletion[m.id] || {
                  insight: false,
                  visualization: false,
                };

                // For animated messages that are still completing
                if (
                  m.role === "assistant" &&
                  m.id === lastAssistantMessageId &&
                  !isTyping &&
                  !completedMessages.has(m.id)
                ) {
                  return (
                    <div className="space-y-4">
                      {insight && (
                        <ExplanationSection
                          text={insight}
                          useTypewriter={true}
                          onComplete={() => {
                            const newSet = new Set(completedMessages).add(m.id);
                            setCompletedMessages(newSet);

                            // Save to sessionStorage
                            if (typeof window !== "undefined") {
                              const sessionId =
                                window.location.pathname.split("/").pop() || "";
                              const storageKey = `completedMessages_${sessionId}`;
                              const completed = Array.from(newSet);
                              sessionStorage.setItem(
                                storageKey,
                                JSON.stringify(completed)
                              );
                            }

                            handleInsightComplete(m.id);
                          }}
                          variant="insight"
                          allowInteraction={true}
                        />
                      )}

                      {/* Visualization Section - Only show after insight completes */}
                      {visualizationData && messageCompletion.insight && (
                        <VisualizationSection
                          messageId={m.id}
                          visualizationData={visualizationData}
                          isPinned={pinnedVisualizations.has(m.id)}
                          onTogglePin={() =>
                            handlePinToggle(m.id, visualizationData)
                          }
                          showExportButtons={!!showExportButtons[m.id]}
                          onToggleExportButtons={() =>
                            setShowExportButtons((prev) => ({
                              ...prev,
                              [m.id]: !prev[m.id],
                            }))
                          }
                          onComplete={() => handleVisualizationComplete(m.id)}
                          allowInteraction={true}
                          accent="green"
                        />
                      )}

                      {/* Follow-up Questions - Only show after visualization completes */}
                      {followUpQuestions && messageCompletion.visualization && (
                        <FollowUpQuestions
                          questions={followUpQuestions}
                          variant="compact"
                          onSelect={(q) => onFollowUpQuestion?.(q)}
                          allowInteraction={true}
                        />
                      )}
                    </div>
                  );
                }

                // For historical messages (non-animated), show everything immediately
                return (
                  <div className="space-y-4">
                    {insight && (
                      <ExplanationSection
                        text={insight}
                        allowInteraction={true}
                        variant="insight"
                      />
                    )}

                    {visualizationData && (
                      <VisualizationSection
                        messageId={m.id}
                        visualizationData={visualizationData}
                        isPinned={pinnedVisualizations.has(m.id)}
                        onTogglePin={() =>
                          handlePinToggle(m.id, visualizationData)
                        }
                        showExportButtons={!!showExportButtons[m.id]}
                        onToggleExportButtons={() =>
                          setShowExportButtons((prev) => ({
                            ...prev,
                            [m.id]: !prev[m.id],
                          }))
                        }
                        allowInteraction={true}
                        accent="green"
                      />
                    )}

                    {followUpQuestions && isLatestAssistant && (
                      <FollowUpQuestions
                        questions={followUpQuestions}
                        variant="boxed"
                        onSelect={(q) => onFollowUpQuestion?.(q)}
                        allowInteraction={true}
                      />
                    )}
                  </div>
                );
              })()}
            </div>
            {m.role === "user" && (
              <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 shadow-lg flex items-center justify-center overflow-hidden">
                {(() => {
                  const userData = selectedProfile;
                  const profileUrl = userData?.data?.profile_image_url;
                  const altName =
                    `${userData?.data?.first_name ?? ""} ${
                      userData?.data?.last_name ?? ""
                    }`.trim() || "User";
                  if (profileUrl) {
                    const Link = require("next/link")
                      .default as unknown as (props: {
                      href: string;
                      className?: string;
                      children: React.ReactNode;
                    }) => React.ReactElement;
                    return (
                      <Link href="/profile" className="block cursor-pointer">
                        <ProfileAvatar
                          src={profileUrl}
                          alt={altName}
                          size={40}
                          className="h-10 w-10"
                        />
                      </Link>
                    );
                  }
                  return (
                    <div className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center">
                      <div className="h-3 w-3 rounded-full bg-white"></div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        );
      })}

      <div ref={bottomRef} />
    </div>
  );
}
