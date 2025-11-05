"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  createSession,
  updateSessionTitle,
  deleteSession,
  sendMessage,
  getSessions,
  getMessages,
} from "@/services/chatService";

// Create a new session
export const createSessionActionPayload = async (
  payload: { title?: string } = {}
) => {
  const { title } = payload;
  const sessions = getSessions();
  const MAX_SESSIONS = 3;

  if (sessions.length >= MAX_SESSIONS) {
    return {
      error: `Maximum ${MAX_SESSIONS} sessions reached`,
      sessionId: null,
    } as const;
  }

  const newSession = createSession(title || `New Chat ${sessions.length + 1}`);
  revalidatePath("/chat");
  return { error: null, sessionId: newSession.id } as const;
};

// Rename a session
export const renameSessionActionPayload = async (payload: {
  id: string;
  title: string;
}) => {
  const { id, title } = payload;
  if (!id || !title.trim()) return { error: "Missing parameters" } as const;
  updateSessionTitle(id, title.trim());
  // Don't revalidate - client-side state update handles UI, prevents unnecessary page reload
  return { error: null } as const;
};

// Delete a session
export const deleteSessionActionPayload = async (payload: { id: string }) => {
  const { id } = payload;
  if (!id) return { error: "Missing parameters" } as const;
  deleteSession(id);
  revalidatePath("/chat");
  return { error: null } as const;
};

// Send a message
export const sendMessageActionPayload = async (payload: {
  sessionId: string;
  query: string;
}) => {
  const { sessionId, query } = payload;
  if (!sessionId || !query.trim())
    return { error: "Missing parameters", success: false } as const;
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const res = sendMessage(sessionId, query.trim());
  revalidatePath(`/chat/${sessionId}`);
  return { success: true, error: null, message: res } as const;
};

// Compatibility form actions
export async function createSessionAction() {
  await createSessionActionPayload({});
}
export async function selectSession(formData: FormData) {
  const id = String(formData.get("id") || "");
  if (!id) return redirect("/chat");
  return redirect(`/chat/${id}`);
}
export async function renameSession(formData: FormData) {
  const id = String(formData.get("id") || "");
  const title = String(formData.get("title") || "").trim();
  if (id && title) await renameSessionActionPayload({ id, title });
  return redirect(`/chat/${id}`);
}
export async function deleteSessionAction(formData: FormData) {
  const id = String(formData.get("id") || "");
  if (id) await deleteSessionActionPayload({ id });
  return;
}
export async function sendMessageAction(formData: FormData) {
  const sessionId = String(formData.get("sessionId") || "");
  const query = String(formData.get("prompt") || "").trim();
  if (!sessionId || !query) return;
  return sendMessageActionPayload({ sessionId, query });
}
export async function sendMessageWithSessionId(
  sessionId: string,
  formData: FormData
): Promise<{ error: string | null; sessionId: string | null } | void> {
  const query = String(formData.get("prompt") || "").trim();
  if (!query) return;
  const result = await sendMessageActionPayload({ sessionId, query });
  if (result && "error" in result && result.error) {
    return { error: result.error, sessionId: null };
  }
  return { error: null, sessionId };
}

// Fetch chat histories
export async function getChatHistoriesAction(sessionId: string) {
  return getMessages(sessionId);
}

// Create new session (message will be sent client-side for consistent animations)
export async function createSessionWithMessage(formData: FormData) {
  // Just create session, don't send message - let client handle it for consistent animations
  const created = await createSessionActionPayload({});
  if (created.error || !created.sessionId) {
    return {
      error: created.error ?? "Failed to create session",
      sessionId: null,
    } as const;
  }

  // Return sessionId and let client send the message
  return { error: null, sessionId: created.sessionId } as const;
}

// Suggestion click handler used by Hero.tsx
export async function suggestionsAsk(formData: FormData) {
  // Just create session, don't send message - let client handle it for consistent animations
  const created = await createSessionActionPayload({});
  if (created.error || !created.sessionId) {
    return {
      error: created.error ?? "Failed to create session",
      sessionId: null,
    } as const;
  }

  // Return sessionId and let client send the message via URL parameter
  return { error: null, sessionId: created.sessionId } as const;
}
