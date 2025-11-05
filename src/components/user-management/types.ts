// src/components/user-management/types.ts

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  gender: "M" | "F";
  status: "active" | "deactivated";
  createdAt: string; // Date string in DD/MM/YYYY format
  avatarUrl?: string;
}

export interface UserManagementProps {
  users?: User[];
  onAddUser?: () => void;
  onViewUser?: (userId: string) => void;
  onDeleteUser?: (userId: string) => void;
  isLoading?: boolean;
}
