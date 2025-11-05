// API utility functions
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";
const V1 = "/api/v1" as const;

const defaultToken =
  process.env.NEXT_PUBLIC_API_TOKEN ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InJhaW5AZ21haWwuY29tIiwiZXhwIjoxNzYxNjExOTQxfQ.bIexGU4mG9ekN3r2bKWODuG4z_tgD8fgVY8czS70HO0";

type Method = "GET" | "POST" | "PUT" | "DELETE";

export async function apiRequest<T>(
  endpoint: string,
  options: {
    method?: Method;
    headers?: Record<string, string>;
    body?: unknown;
  } = {}
): Promise<T> {
  const { method = "GET", headers = {}, body } = options;
  const url = `${API_BASE_URL}${V1}${endpoint}`;

  const finalHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${defaultToken}`,
    ...headers,
  };

  try {
    const response = await fetch(url, {
      method,
      headers: finalHeaders,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      throw new Error(
        `API ${method} ${url} failed: ${response.status} ${errorText}`
      );
    }

    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      return await response.json();
    }

    return (await response.text()) as unknown as T;
  } catch (error) {
    console.error(`API request failed for ${method} ${url}:`, error);
    throw error;
  }
}

export const api = {
  get: <T>(endpoint: string, headers?: Record<string, string>) =>
    apiRequest<T>(endpoint, { method: "GET", headers }),
  post: <T>(
    endpoint: string,
    body?: unknown,
    headers?: Record<string, string>
  ) => apiRequest<T>(endpoint, { method: "POST", body, headers }),
  put: <T>(
    endpoint: string,
    body?: unknown,
    headers?: Record<string, string>
  ) => apiRequest<T>(endpoint, { method: "PUT", body, headers }),
  del: <T>(endpoint: string, headers?: Record<string, string>) =>
    apiRequest<T>(endpoint, { method: "DELETE", headers }),
};
