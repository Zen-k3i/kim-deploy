export interface ChangePasswordDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
  onError?: (title: string, description: string) => void;
}

export interface ChangePasswordFormData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ChangeRecoveryEmailFormData {
  currentPassword?: string;
  newEmail?: string;
}
