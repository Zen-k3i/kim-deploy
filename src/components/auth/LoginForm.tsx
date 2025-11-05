"use client";

import React, { useState, useRef, useEffect } from "react";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toastConfig } from "../toast/toastConfig";
import { loginSchema } from "@/lib/zod/loginSchema";

type LoginFormData = z.infer<typeof loginSchema>;

interface LoginErrors {
  emailOrUsername?: string;
  password?: string;
  general?: string;
}

export const LoginForm = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<LoginFormData>({
    emailOrUsername: "",
    password: "",
  });
  const [errors, setErrors] = useState<LoginErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const emailInputRef = useRef<HTMLInputElement>(null);

  // Auto-focus email input on mount
  useEffect(() => {
    emailInputRef.current?.focus();
  }, []);

  // Handle input changes
  const handleInputChange = (field: keyof LoginFormData, value: string) => {
    // Enforce max length on input
    if (field === "emailOrUsername" && value.length > 254) {
      return;
    }
    if (field === "password" && value.length > 128) {
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  // Validate form using Zod
  const validateForm = (): boolean => {
    const result = loginSchema.safeParse(formData);

    if (!result.success) {
      const newErrors: LoginErrors = {};
      result.error.issues.forEach((error) => {
        const field = error.path[0] as keyof LoginErrors;
        newErrors[field] = error.message;
      });
      setErrors(newErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  // Handle form submission - COMPLETELY FAKE FOR DEMO
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Clear general error
    setErrors((prev) => ({ ...prev, general: undefined }));

    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const trimmedEmailOrUsername = formData.emailOrUsername.trim();
      const password = formData.password;

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // ========== FAKE LOGIN LOGIC - DEMO ONLY ==========
      let user = null;

      if (
        trimmedEmailOrUsername === "admin@sqlyst" &&
        password === "admin123"
      ) {
        user = {
          id: "admin-1",
          email: "admin@sqlyst",
          name: "Admin User",
          role: "admin",
          isAdmin: true,
        };
      } else if (
        trimmedEmailOrUsername === "demo@sqlyst.com" &&
        password === "demo123"
      ) {
        user = {
          id: "user-1",
          email: "demo@sqlyst.com",
          name: "Demo User",
          role: "user",
          isAdmin: false,
        };
      } else {
        toastConfig.error("Invalid Credentials");
        // setErrors({
        //   general:
        //     "Invalid email or password. Try demo@sqlyst.com / demo123 or admin@sqlyst.com / admin123",
        // });
        setIsLoading(false);
        return;
      }

      // Store fake user data in localStorage
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("isAuthenticated", "true");

      toastConfig.success("Login successful!");

      console.log("Login successful!", user);

      // Redirect based on role
      if (user.isAdmin) {
        router.push("/setup-email");
      } else {
        router.push("/change-password");
      }
      // ========== END FAKE LOGIN LOGIC ==========
    } catch (error) {
      console.error("Login error:", error);
      setErrors({
        general: "An error occurred. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md space-y-8">
      {/* Mobile Logo */}
      <div className="lg:hidden flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
          <span className="text-white text-xl font-bold">SQ</span>
        </div>
        <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          SQLyst
        </span>
      </div>

      {/* Header */}
      <div className="">
        <h2 className="text-4xl font-bold text-gray-900 tracking-tight">
          Log In
        </h2>
        <div className="mb-5 mt-7 w-32 h-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
        <p className="text-gray-600 text-sm pt-2">
          Welcome to our{" "}
          <span className="text-blue-600 font-semibold">SQLyst</span>, your
          all-in-one platform for easy data access, visualization, and analysis.
        </p>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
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
            className="text-gray-700 text-sm font-semibold"
          >
            Email or username
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="Email or username"
            value={formData.emailOrUsername}
            onChange={(e) =>
              handleInputChange("emailOrUsername", e.target.value)
            }
            className={`h-12 text-base ${
              errors.emailOrUsername
                ? "border-red-500 focus-visible:ring-red-500"
                : ""
            }`}
            aria-invalid={!!errors.emailOrUsername}
            aria-describedby={
              errors.emailOrUsername ? "email-error" : undefined
            }
            disabled={isLoading}
            maxLength={254}
            ref={emailInputRef}
          />
          {errors.emailOrUsername && (
            <p id="email-error" className="text-red-500 text-sm mt-1">
              {errors.emailOrUsername}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-2">
          <Label
            htmlFor="password"
            className="text-gray-700 text-sm font-semibold"
          >
            Password
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              className={`h-12 text-base pr-12 ${
                errors.password
                  ? "border-red-500 focus-visible:ring-red-500"
                  : ""
              }`}
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
              disabled={isLoading}
              maxLength={128}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
              aria-label={showPassword ? "Hide password" : "Show password"}
              disabled={isLoading}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>
          {errors.password && (
            <p id="password-error" className="text-red-500 text-sm mt-1">
              {errors.password}
            </p>
          )}
        </div>

        {/* Forgot Password Link */}
        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer"
          >
            Forgot Password?
          </Link>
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
              <span>Logging in...</span>
            </div>
          ) : (
            "Login"
          )}
        </Button>
      </form>

      {/* Demo Credentials Info */}
      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-xs font-semibold text-blue-900 mb-2">
          Demo Credentials:
        </p>
        <p className="text-xs text-blue-700">Admin: admin@sqlyst / admin123</p>
        <p className="text-xs text-blue-700">User: demo@sqlyst.com / demo123</p>
      </div>
    </div>
  );
};
