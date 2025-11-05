"use client";

import React, { useState, useRef, useEffect } from "react";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { toastConfig } from "../toast/toastConfig";

// Zod validation schema
const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .max(254, "Email must not exceed 254 characters")
    .email("Please enter a valid email address"),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

interface ForgotPasswordErrors {
  email?: string;
  general?: string;
  success?: string;
}

export const ForgotPasswordForm = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<ForgotPasswordFormData>({
    email: "",
  });
  const [errors, setErrors] = useState<ForgotPasswordErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const emailInputRef = useRef<HTMLInputElement>(null);

  // Auto-focus email input on mount
  useEffect(() => {
    emailInputRef.current?.focus();
  }, []);

  // Handle input changes
  const handleInputChange = (value: string) => {
    if (value.length > 254) {
      return;
    }

    setFormData({
      email: value,
    });

    // Clear error when user starts typing
    if (errors.email) {
      setErrors((prev) => ({
        ...prev,
        email: undefined,
      }));
    }
  };

  // Validate form using Zod
  const validateForm = (): boolean => {
    const result = forgotPasswordSchema.safeParse(formData);

    if (!result.success) {
      const newErrors: ForgotPasswordErrors = {};
      result.error.issues.forEach((error) => {
        const field = error.path[0] as keyof ForgotPasswordErrors;
        newErrors[field] = error.message;
      });
      setErrors(newErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Clear messages
    setErrors((prev) => ({
      ...prev,
      general: undefined,
      success: undefined,
    }));

    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Mock test: Check if email is admin email
      const trimmedEmail = formData.email.trim().toLowerCase();
      const adminEmail = "admin@sqlyst.com";

      if (trimmedEmail !== adminEmail) {
        // If not admin email, show error toast
        toastConfig.error(
          "Only admin can change password with email. Please ask admin to reset your password."
        );
        // setErrors({
        //   general:
        //     "Only admin can change password with email. Please ask admin for a new password.",
        // });
        setIsLoading(false);
        return;
      }

      // If it is admin email, proceed with OTP
      console.log("Password reset email sent to:", formData.email);

      toastConfig.success("OTP sent to your email!");

      // Store email in localStorage for OTP verification
      localStorage.setItem("forgotPasswordEmail", formData.email);

      // Initialize OTP resend timer (60 seconds)
      const timerDuration = 60; // seconds
      const endTime = Date.now() + timerDuration * 1000;
      localStorage.setItem(
        "forgotPasswordEmail_resend_timer",
        endTime.toString()
      );

      // Redirect to OTP verification page
      setTimeout(() => {
        router.push("/forgot-password-otp");
      }, 1500);
    } catch (error) {
      console.error("Forgot password error:", error);
      toastConfig.error("An error occurred. Please try again.");
      setErrors({
        general: "An error occurred. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md space-y-8">
      {/* Header */}
      <div className="space-y-3">
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
          Forgot Password
        </h1>
        <div className="mb-5 mt-7 w-32 h-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
        <p className="text-gray-600 text-sm pt-2">
          Enter your email to enable setting new password.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {/* Success Message */}
        {errors.success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
            {errors.success}
          </div>
        )}

        {/* General Error Message */}
        {errors.general && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {errors.general}
          </div>
        )}

        {/* Email Field */}
        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="text-gray-900 text-sm font-semibold"
          >
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => handleInputChange(e.target.value)}
            className={`h-12 text-base bg-gray-50 ${
              errors.email ? "border-red-500 focus-visible:ring-red-500" : ""
            }`}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            disabled={isLoading}
            maxLength={254}
            ref={emailInputRef}
          />
          {errors.email && (
            <p id="email-error" className="text-red-500 text-sm mt-1">
              {errors.email}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-12  cursor-pointer"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Submitting...</span>
            </div>
          ) : (
            "Submit"
          )}
        </Button>
      </form>
      {/* Demo Credentials Info */}
      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-xs font-semibold text-blue-900 mb-2">
          Admin Email for forgot password:
        </p>
        <p className="text-xs text-blue-700">admin@sqlyst.com</p>
      </div>
    </div>
  );
};
