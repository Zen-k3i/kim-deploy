export interface User {
  id: string;
  email: string;
  name?: string;
  role?: string;
  isAdmin?: boolean;
  permissions?: string[];
  [key: string]: unknown;
}

export interface AuthResponse {
  status: number;
  detail?: string;
  payload?: User;
  token?: string;
}

