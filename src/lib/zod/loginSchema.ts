import { z } from "zod";

export const loginSchema = z.object({
  emailOrUsername: z.string().min(1, "email or username cannot be empty"),
  password: z.string().min(1, "password cannot be empty"),
});

export type LoginFormData = z.infer<typeof loginSchema>;
