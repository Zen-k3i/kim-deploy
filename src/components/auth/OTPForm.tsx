"use client";

import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { toastConfig } from "../toast/toastConfig";

interface OTPErrors {
  general?: string;
  success?: string;
}

interface OTPFormProps {
  digits?: number;
  storageKey?: string;
  redirectPath?: string;
  successMessage?: string;
}

export const OTPForm = ({
  digits = 6,
  storageKey = "setupEmail",
  redirectPath = "/dashboard",
  successMessage = "OTP verified successfully! Redirecting to admin dashboard...",
}: OTPFormProps) => {
  const router = useRouter();
  const initialOtp = Array(digits).fill("");
  const [otp, setOtp] = useState<string[]>(initialOtp);
  const [errors, setErrors] = useState<OTPErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState<string>("");
  const [resendTimer, setResendTimer] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isSubmittingRef = useRef<boolean>(false);

  // Auto-focus the first OTP input field when the component mounts
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  // Retrieve email from localStorage on mount
  useEffect(() => {
    const storedEmail = localStorage.getItem(storageKey);
    if (storedEmail) {
      setEmail(storedEmail);
    }
  }, [storageKey]);

  // Restore resend timer from localStorage on mount
  useEffect(() => {
    const timerKey = `${storageKey}_resend_timer`;
    const storedTimerEnd = localStorage.getItem(timerKey);

    if (storedTimerEnd) {
      const endTime = parseInt(storedTimerEnd, 10);
      const now = Date.now();
      const remaining = Math.ceil((endTime - now) / 1000);

      if (remaining > 0) {
        setResendTimer(remaining);

        // Restart the countdown interval
        timerIntervalRef.current = setInterval(() => {
          setResendTimer((prev) => {
            const currentTime = Date.now();
            const remaining = Math.ceil((endTime - currentTime) / 1000);

            if (remaining <= 0) {
              localStorage.removeItem(timerKey);
              if (timerIntervalRef.current) {
                clearInterval(timerIntervalRef.current);
                timerIntervalRef.current = null;
              }
              return 0;
            }
            return remaining;
          });
        }, 1000);
      } else {
        // Timer already expired, clean up
        localStorage.removeItem(timerKey);
      }
    }

    // Cleanup on unmount
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    };
  }, [storageKey]);

  // Auto-submit when all OTP digits are entered
  useEffect(() => {
    const otpString = otp.join("");
    if (otpString.length === digits && !isLoading && !isSubmittingRef.current) {
      formRef.current?.requestSubmit();
    }
  }, [otp, isLoading, digits]);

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
    if (value && index < digits - 1) {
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
    const digitsOnly = pastedData.replace(/\D/g, "").slice(0, digits);

    if (digitsOnly.length === digits) {
      const newOtp = digitsOnly.split("");
      setOtp(newOtp);
      inputRefs.current[digits - 1]?.focus();
    }
  };

  // Validate OTP
  const validateOTP = (): boolean => {
    const otpString = otp.join("");

    if (otpString.length !== digits) {
      setErrors({
        general: `Please enter all ${digits} digits of the OTP`,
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

      // Here you would call your actual API to verify OTP
      // const response = await verifyOTPService({ email, otp: otp.join("") });

      const otpString = otp.join("");
      console.log("OTP verified successfully!", { email, otp: otpString });
      toastConfig.success("OTP verified successfully!");

      // setErrors({
      //   success: successMessage,
      // });

      // Clear stored email and timer
      localStorage.removeItem(storageKey);
      const timerKey = `${storageKey}_resend_timer`;
      localStorage.removeItem(timerKey);

      // Clear timer interval if it exists
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
      setResendTimer(0);

      // Redirect
      setTimeout(() => {
        router.push(redirectPath);
      }, 1500);
    } catch (error) {
      console.error("OTP verification error:", error);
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

    // Clear any existing timer interval
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }

    // setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log("OTP resent to", email);

      toastConfig.success("OTP resent successfully!");

      // Set resend timer and store end time in localStorage
      const timerDuration = 60; // seconds
      const endTime = Date.now() + timerDuration * 1000;
      const timerKey = `${storageKey}_resend_timer`;
      localStorage.setItem(timerKey, endTime.toString());

      setResendTimer(timerDuration);

      timerIntervalRef.current = setInterval(() => {
        setResendTimer((prev) => {
          const currentTime = Date.now();
          const remaining = Math.ceil((endTime - currentTime) / 1000);

          if (remaining <= 0) {
            localStorage.removeItem(timerKey);
            if (timerIntervalRef.current) {
              clearInterval(timerIntervalRef.current);
              timerIntervalRef.current = null;
            }
            return 0;
          }
          return remaining;
        });
      }, 1000);

      // Clear OTP inputs
      setOtp(initialOtp);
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
          className="w-full  cursor-pointer"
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
              : "text-blue-500 hover:text-blue-600"
          } cursor-pointer`}
        >
          {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend"}
        </button>
      </div>
    </div>
  );
};
