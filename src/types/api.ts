// types/api.ts
export interface ApiResponse<T = unknown> {
  success: boolean;
  status: number;
  message?: string;
  payload?: T;
  timestamp: string;
}

// Matches your backend responses that use `data` and `status_code`
export interface BackendResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T;
  status_code: number;
  timestamp: string;
}

export interface PaginationResponse {
  page: number;
  offset: number;
  limit: number;
  nextPage: number;
  previousPage: number;
  firstPage: number;
  lastPage: number;
  totalCount: number;
}

export interface PaginatedPayload<T> {
  items: T[];
  pagination: PaginationResponse;
}
