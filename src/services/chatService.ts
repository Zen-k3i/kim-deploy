// chatService.ts
import type { ChatMessage } from "@/types/chat";
import { getMockChatResponse } from "@/lib/chat/chat_mock";

// ------------------------------
// In-memory storage
// ------------------------------
type Session = {
  id: string;
  title: string;
  createdAt: string;
};

// Persist across HMR in development
const globalForChat = globalThis as unknown as {
  __chat_sessions?: Record<string, Session>;
  __chat_store?: Record<string, ChatMessage[]>;
};

const sessions: Record<string, Session> =
  globalForChat.__chat_sessions || (globalForChat.__chat_sessions = {});
const chatStore: Record<string, ChatMessage[]> =
  globalForChat.__chat_store || (globalForChat.__chat_store = {});

// ------------------------------
// Session functions
// ------------------------------
export function createSession(title: string): Session {
  const id = `session-${Date.now()}`;
  const newSession: Session = {
    id,
    title,
    createdAt: new Date().toISOString(),
  };
  sessions[id] = newSession;
  chatStore[id] = [];
  return newSession;
}

export function updateSessionTitle(sessionId: string, title: string) {
  if (sessions[sessionId]) {
    sessions[sessionId].title = title;
  }
}

export function deleteSession(sessionId: string) {
  delete sessions[sessionId];
  delete chatStore[sessionId];
}

export function getSessions(): Session[] {
  return Object.values(sessions);
}

// ------------------------------
// Chat message functions
// ------------------------------
export function addMessage(sessionId: string, message: ChatMessage) {
  if (!chatStore[sessionId]) chatStore[sessionId] = [];
  chatStore[sessionId].push(message);
}

export function getMessages(sessionId: string): ChatMessage[] {
  return chatStore[sessionId] || [];
}

// ------------------------------
// Simulate sending a chat
// ------------------------------
export function sendMessage(
  sessionId: string,
  userMessage: string
): ChatMessage {
  const timestamp = new Date().toISOString();

  // User message
  const userMsg: ChatMessage = {
    id: `user-${timestamp}`,
    role: "user",
    content: userMessage,
    createdAt: timestamp,
  };
  addMessage(sessionId, userMsg);

  // AI response
  const response = getMockChatResponse(userMessage);
  const aiMsg: ChatMessage = {
    id: `assistant-${timestamp}`,
    role: "assistant",
    content: JSON.stringify({
      explanation: response.explanation,
      follow_up_questions: response.follow_up_questions,
      visualization_data: response.visualization_data,
    }),
    createdAt: timestamp,
  };
  addMessage(sessionId, aiMsg);

  return aiMsg;
}

// ------------------------------
// Utility: clear all data (optional)
// ------------------------------
export function clearAll() {
  Object.keys(sessions).forEach((id) => delete sessions[id]);
  Object.keys(chatStore).forEach((id) => delete chatStore[id]);
}
