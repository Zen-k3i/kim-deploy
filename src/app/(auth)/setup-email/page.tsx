"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { AuthBranding2 } from "@/components/auth/AuthBranding2";
import { toastConfig } from "@/components/toast/toastConfig";

interface SetupEmailFormData {
  email: string;
}

interface SetupEmailErrors {
  email?: string;
  general?: string;
  success?: string;
}

const MAX_EMAIL_LENGTH = 254;

const SetupEmailPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<SetupEmailFormData>({
    email: "",
  });
  const [errors, setErrors] = useState<SetupEmailErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  // Email validation
  const validateEmail = (email: string): string | undefined => {
    if (!email) {
      return "Email is required";
    }

    const trimmedEmail = email.trim();

    if (trimmedEmail.length > MAX_EMAIL_LENGTH) {
      return `Email must not exceed ${MAX_EMAIL_LENGTH} characters`;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return "Please enter a valid email address";
    }

    return undefined;
  };

  // Handle input changes
  const handleInputChange = (value: string) => {
    if (value.length > MAX_EMAIL_LENGTH) {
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

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: SetupEmailErrors = {};

    const emailError = validateEmail(formData.email);
    if (emailError) newErrors.email = emailError;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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

      // Here you would call your actual API to setup email
      // const response = await setupEmailService(formData);

      console.log("Email setup successful!", formData);

      toastConfig.success("OTP sent to your email!");

      // Store email in localStorage for OTP page
      localStorage.setItem("setupEmail", formData.email);

      // Initialize OTP resend timer (60 seconds)
      const timerDuration = 60; // seconds
      const endTime = Date.now() + timerDuration * 1000;
      localStorage.setItem("setupEmail_resend_timer", endTime.toString());

      // Redirect to OTP verification page
      setTimeout(() => {
        router.push("/otp-verification");
      }, 1500);
    } catch (error) {
      console.error("Email setup error:", error);
      toastConfig.error("An error occurred. Please try again.");
      setErrors({
        general:
          "An error occurred while setting up your email. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full overflow-hidden bg-white">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col p-8 items-center justify-center">
        <div className="w-full max-w-md space-y-8">
          {/* Header */}
          <div className="space-y-3">
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
              Set Up Your Email
            </h1>
            <div className="w-40 h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
            <p className="text-gray-600 text-sm pt-2">
              Enter your email to enable secure password recovery.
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
                  errors.email
                    ? "border-red-500 focus-visible:ring-red-500"
                    : ""
                }`}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                disabled={isLoading}
                maxLength={MAX_EMAIL_LENGTH}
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
              className="w-full h-12 cursor-pointer"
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
        </div>
      </div>

      {/* Right Side - Branding (Hidden on mobile) */}
      <AuthBranding2 />
    </div>
  );
};

export default SetupEmailPage;
