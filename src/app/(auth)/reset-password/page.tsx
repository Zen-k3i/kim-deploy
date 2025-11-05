"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { AuthBranding2 } from "@/components/auth/AuthBranding2";
import { BackButton } from "@/components/auth/BackButton";
import {
  resetPasswordSchema,
  type PasswordFormData,
} from "@/lib/zod/passwordSchema";
import { toastConfig } from "@/components/toast/toastConfig";

interface ResetPasswordErrors {
  newPassword?: string;
  confirmPassword?: string;
  general?: string;
  success?: string;
}

const MAX_PASSWORD_LENGTH = 128;

const ResetPasswordPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<PasswordFormData>({
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<ResetPasswordErrors>({});
  const [showPasswords, setShowPasswords] = useState({
    new: false,
    confirm: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  // Check if passwords match
  const passwordsMatch =
    formData.newPassword &&
    formData.confirmPassword &&
    formData.newPassword === formData.confirmPassword;

  // Validate field on change
  const validateField = (field: keyof PasswordFormData, value: string) => {
    if (field === "newPassword") {
      const result = resetPasswordSchema.safeParse({
        newPassword: value,
        confirmPassword: formData.confirmPassword,
      });

      if (!result.success) {
        const fieldError = result.error.issues.find(
          (issue) => issue.path[0] === "newPassword"
        );
        if (fieldError) {
          setErrors((prev) => ({
            ...prev,
            newPassword: fieldError.message,
          }));
          return;
        }
      }

      // Check confirm password match if both are filled
      if (formData.confirmPassword && value !== formData.confirmPassword) {
        setErrors((prev) => ({
          ...prev,
          confirmPassword: "Passwords do not match",
        }));
      } else if (
        formData.confirmPassword &&
        value === formData.confirmPassword
      ) {
        setErrors((prev) => ({
          ...prev,
          confirmPassword: undefined,
        }));
      }

      setErrors((prev) => ({
        ...prev,
        newPassword: undefined,
      }));
    } else if (field === "confirmPassword") {
      if (!value) {
        setErrors((prev) => ({
          ...prev,
          confirmPassword: undefined,
        }));
        return;
      }

      if (value !== formData.newPassword) {
        setErrors((prev) => ({
          ...prev,
          confirmPassword: "Passwords do not match",
        }));
      } else {
        setErrors((prev) => ({
          ...prev,
          confirmPassword: undefined,
        }));
      }
    }
  };

  // Handle input changes
  const handleInputChange = (field: keyof PasswordFormData, value: string) => {
    if (value.length > MAX_PASSWORD_LENGTH) {
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Validate the field
    validateField(field, value);
  };

  // Toggle password visibility
  const togglePasswordVisibility = (field: "new" | "confirm") => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  // Validate all fields using Zod
  const validateForm = (): boolean => {
    const result = resetPasswordSchema.safeParse(formData);

    if (!result.success) {
      const newErrors: ResetPasswordErrors = {};
      result.error.issues.forEach((error) => {
        const field = error.path[0] as keyof ResetPasswordErrors;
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

      console.log("Password reset successfully!");

      toastConfig.success("New password created successfully!");

      // Clear stored email
      localStorage.removeItem("forgotPasswordEmail");

      // Redirect to success page
      setTimeout(() => {
        router.push("/password-reset-success");
      }, 1500);
    } catch (error) {
      console.error("Password reset error:", error);
      toastConfig.error("An error occurred. Please try again.");
      setErrors({
        general:
          "An error occurred while resetting your password. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="flex min-h-screen w-full overflow-hidden bg-white">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col p-8">
        {/* Back Button */}
        {/* <button
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600 font-semibold mb-12 w-fit transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button> */}
        <BackButton />

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-md space-y-8">
            {/* Header */}
            <div className="space-y-3">
              <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
                Create New Password
              </h1>
              <div className="w-40 h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
              <p className="text-gray-600 text-sm pt-2">
                Please enter your new password to reset your account.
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

              {/* New Password Field */}
              <div className="space-y-2">
                <Label
                  htmlFor="newPassword"
                  className="text-gray-700 text-sm font-semibold"
                >
                  New Password
                </Label>
                <div className="relative">
                  <Input
                    id="newPassword"
                    type={showPasswords.new ? "text" : "password"}
                    placeholder="new password"
                    value={formData.newPassword}
                    onChange={(e) =>
                      handleInputChange("newPassword", e.target.value)
                    }
                    className={`h-12 text-base pr-12 bg-gray-50 focus-visible:ring-0 focus-visible:ring-offset-0 ${
                      errors.newPassword ? "border-red-400" : ""
                    }`}
                    aria-invalid={!!errors.newPassword}
                    aria-describedby={
                      errors.newPassword ? "newPassword-error" : undefined
                    }
                    disabled={isLoading}
                    maxLength={MAX_PASSWORD_LENGTH}
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility("new")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
                    aria-label={
                      showPasswords.new ? "Hide password" : "Show password"
                    }
                    disabled={isLoading}
                  >
                    {showPasswords.new ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {errors.newPassword && (
                  <p
                    id="newPassword-error"
                    className="text-red-500 text-sm mt-1"
                  >
                    {errors.newPassword}
                  </p>
                )}
              </div>

              {/* Confirm Password Field */}
              <div className="space-y-2">
                <Label
                  htmlFor="confirmPassword"
                  className="text-gray-700 text-sm font-semibold"
                >
                  Confirm Password
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showPasswords.confirm ? "text" : "password"}
                    placeholder="confirm password"
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      handleInputChange("confirmPassword", e.target.value)
                    }
                    className={`h-12 text-base pr-12 bg-gray-50 focus-visible:ring-0 focus-visible:ring-offset-0 ${
                      errors.confirmPassword
                        ? "border-red-400"
                        : formData.confirmPassword && passwordsMatch
                        ? "border-green-400"
                        : ""
                    }`}
                    aria-invalid={!!errors.confirmPassword}
                    aria-describedby={
                      errors.confirmPassword
                        ? "confirmPassword-error"
                        : undefined
                    }
                    disabled={isLoading}
                    maxLength={MAX_PASSWORD_LENGTH}
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility("confirm")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
                    aria-label={
                      showPasswords.confirm ? "Hide password" : "Show password"
                    }
                    disabled={isLoading}
                  >
                    {showPasswords.confirm ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword ? (
                  <p
                    id="confirmPassword-error"
                    className="text-red-500 text-sm mt-1"
                  >
                    {errors.confirmPassword}
                  </p>
                ) : formData.confirmPassword && passwordsMatch ? (
                  <p className="text-green-600 text-sm mt-1">Passwords match</p>
                ) : null}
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
                    <span>Creating New Password...</span>
                  </div>
                ) : (
                  "Create New Password"
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Right Side - Branding (Hidden on mobile) */}
      <AuthBranding2 />
    </div>
  );
};

export default ResetPasswordPage;
