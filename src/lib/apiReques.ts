import { baseUrl } from "@/services/constants";

export async function apiRequest(
  endpoint: string,
  method: string = "GET",
  body: object | null = null,
  token: string = "",
  //   fetchOptions is an object that contains the options for the fetch request
  fetchOptions: object = {}
) {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const options: RequestInit = {
    method,
    headers,
    ...fetchOptions,
  };

  if (body) {
    options.body = JSON.stringify(body);
  }
  const response = await fetch(`${baseUrl}${endpoint}`, options);
  const data = await response.json();
  return data;
}
