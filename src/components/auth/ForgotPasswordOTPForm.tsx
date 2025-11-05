"use client";

import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { toastConfig } from "../toast/toastConfig";

interface OTPErrors {
  general?: string;
  success?: string;
}

export const ForgotPasswordOTPForm = () => {
  const router = useRouter();
  const [otp, setOtp] = useState<string[]>(["", "", "", "", ""]);
  const [errors, setErrors] = useState<OTPErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState<string>("");
  const [resendTimer, setResendTimer] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const isSubmittingRef = useRef<boolean>(false);

  // Retrieve email from localStorage and auto-focus first OTP input on mount
  useEffect(() => {
    const storedEmail = localStorage.getItem("forgotPasswordEmail");
    if (storedEmail) {
      setEmail(storedEmail);
    }
    // Auto-focus first OTP input
    inputRefs.current[0]?.focus();
  }, []);

  // Auto-submit when all OTP digits are entered
  useEffect(() => {
    const otpString = otp.join("");
    if (otpString.length === 5 && !isLoading && !isSubmittingRef.current) {
      formRef.current?.requestSubmit();
    }
  }, [otp, isLoading]);

  // Handle OTP input change
  const handleOTPChange = (index: number, value: string) => {
    // Only allow digits
    if (!/^\d*$/.test(value)) {
      return;
    }

    // Only allow single digit
    if (value.length > 1) {
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Clear error when user starts typing
    if (errors.general) {
      setErrors((prev) => ({
        ...prev,
        general: undefined,
      }));
    }

    // Move to next input if digit is entered
    if (value && index < 4) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace key
  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (otp[index]) {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  // Paste OTP from clipboard
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text");
    const digitsOnly = pastedData.replace(/\D/g, "").slice(0, 5);

    if (digitsOnly.length === 5) {
      const newOtp = digitsOnly.split("");
      setOtp(newOtp);
      inputRefs.current[4]?.focus();
    }
  };

  // Validate OTP
  const validateOTP = (): boolean => {
    const otpString = otp.join("");

    if (otpString.length !== 5) {
      setErrors({
        general: "Please enter all 5 digits of the OTP",
      });
      return false;
    }

    return true;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent multiple submissions
    if (isSubmittingRef.current || isLoading) {
      return;
    }

    // Clear messages
    setErrors((prev) => ({
      ...prev,
      general: undefined,
      success: undefined,
    }));

    // Validate OTP
    if (!validateOTP()) {
      isSubmittingRef.current = false;
      return;
    }

    isSubmittingRef.current = true;
    setIsLoading(true);

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const otpString = otp.join("");
      console.log("OTP verified successfully!", { email, otp: otpString });

      toastConfig.success("OTP verified successfully!");

      // Redirect to reset password page
      setTimeout(() => {
        router.push("/reset-password");
      }, 1500);
    } catch (error) {
      console.error("OTP verification error:", error);
      toastConfig.error("Invalid OTP. Please try again.");
      setErrors({
        general: "Invalid OTP. Please try again.",
      });
      isSubmittingRef.current = false;
    } finally {
      setIsLoading(false);
      // Reset submitting ref after a short delay to allow state to settle
      setTimeout(() => {
        isSubmittingRef.current = false;
      }, 100);
    }
  };

  // Handle resend OTP
  const handleResend = async () => {
    if (resendTimer > 0) return;

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log("OTP resent to", email);

      toastConfig.success("OTP resent successfully!");

      // Set resend timer
      setResendTimer(60);
      const timer = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // Clear OTP inputs
      setOtp(["", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } catch (error) {
      console.error("Resend error:", error);
      setErrors({
        general: "Failed to resend OTP. Please try again.",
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
          OTP Verification!
        </h1>
        <div className="mb-5 mt-7 w-32 h-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
        <p className="text-gray-600 text-sm pt-2">
          Please enter the OTP sent to{" "}
          <span className="font-semibold">{email || "your email"}</span>
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-8"
        noValidate
        ref={formRef}
      >
        {/* Success Message */}
        {errors.success && (
          <div className="bg-green-50 border border-green-500 text-green-500 px-4 py-3 rounded-lg text-sm">
            {errors.success}
          </div>
        )}

        {/* General Error Message */}
        {errors.general && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {errors.general}
          </div>
        )}

        {/* OTP Input Boxes */}
        <div className="flex gap-3 justify-center">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOTPChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              className="w-14 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              aria-label={`OTP digit ${index + 1}`}
              disabled={isLoading}
            />
          ))}
        </div>

        {/* Verify Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-12 text-base font-semibold bg-blue-500 hover:bg-blue-600 transition-all duration-200 shadow-md hover:shadow-lg cursor-pointer"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Verifying...</span>
            </div>
          ) : (
            "Verify"
          )}
        </Button>
      </form>

      {/* Resend Code Link */}
      <div className="flex items-center justify-center gap-2 text-sm">
        <span className="text-gray-600">Didn&apos;t receive Code?</span>
        <button
          type="button"
          onClick={handleResend}
          disabled={resendTimer > 0 || isLoading}
          className={`font-semibold transition-colors ${
            resendTimer > 0 || isLoading
              ? "text-gray-400 cursor-not-allowed"
              : "text-blue-500 hover:text-blue-600 cursor-pointer"
          }`}
        >
          {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend"}
        </button>
      </div>
    </div>
  );
};
