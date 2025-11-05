import { z } from "zod";

// Password validation helper
const passwordValidation = (fieldName: string = "Password") =>
  z
    .string()
    .min(8, `${fieldName} must be at least 8 characters`)
    .max(128, `${fieldName} must not exceed 128 characters`)
    .regex(/[A-Z]/, `${fieldName} must contain at least one uppercase letter`)
    .regex(/[a-z]/, `${fieldName} must contain at least one lowercase letter`)
    .regex(/[0-9]/, `${fieldName} must contain at least one number`)
    .regex(
      /[^A-Za-z0-9]/,
      `${fieldName} must contain at least one special character`
    );

// Base password schema (for current password - may not need all validations)
const basePasswordSchema = (fieldName: string = "Password") =>
  z
    .string()
    .min(8, `${fieldName} must be at least 8 characters`)
    .max(128, `${fieldName} must not exceed 128 characters`);

export const personalInformationSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  gender: z.enum(["male", "female", "other"], {
    error: "Gender is required",
  }),
});

export const changePasswordSchema = z
  .object({
    currentPassword: basePasswordSchema("Current password"),
    newPassword: passwordValidation("New password"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: "New password must be different from current password",
    path: ["newPassword"],
  });

export const currentPasswordSchema = z.object({
  currentPassword: basePasswordSchema("Current password"),
});

export const emailSchema = z.object({
  newEmail: z.string().email("Invalid email address"),
});

export type ChangeRecoveryEmailFormDataSchema =
  | z.infer<typeof currentPasswordSchema>
  | z.infer<typeof emailSchema>;
