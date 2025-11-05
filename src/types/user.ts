export enum UserRole {
  ADMIN = "admin",
  USER = "user",
}

export interface UserProfile {
  id: string;
  email: string;
  name?: string;
  role: UserRole;
  isAdmin: boolean;
  createdAt?: string;
  updatedAt?: string;
}

