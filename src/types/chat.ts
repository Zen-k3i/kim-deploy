import { ApiResponse, PaginatedPayload } from "./api";

// Session types based on API schema
export type SessionData = {
  session_id: string;
  session_title: string;
  created_at: string;
};

export type ChatSession = {
  id: string;
  title: string;
  createdAt: string;
};

// Chat history types based on API schema
export type ChatHistoryData = {
  session_id: string;
  user_message: string;
  model_response: Record<string, unknown>;
  created_at: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
};

// Chat response types
export type ChatResponseData = {
  explanation: string;
  follow_up_questions: string[];
  visualization_data: Record<string, unknown> | null;
};

export type ChatResponse = {
  explanation: string;
  followUpQuestions: string[];
  visualizationData: Record<string, unknown>;
};

// UI component types
export type ChatItem = {
  id: string;
  title: string;
  createdAt: string;
};

// API Response types using your existing structure
export type SessionApiResponse = ApiResponse<SessionData>;
export type SessionsApiResponse = ApiResponse<SessionData[]>;
export type ChatHistoriesApiResponse = ApiResponse<
  PaginatedPayload<ChatHistoryData>
>;
