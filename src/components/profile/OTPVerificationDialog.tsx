"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toastConfig } from "../toast/toastConfig";

interface OTPVerificationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  email: string;
  onVerify: (otp: string) => Promise<void> | void;
  onResend: () => void;
  onBack: () => void;
}

export function OTPVerificationDialog({
  open,
  onOpenChange,
  email,
  onVerify,
  onResend,
  onBack,
}: OTPVerificationDialogProps) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (open) {
      // Add a small delay before showing content for smoother transition
      const timer = setTimeout(() => {
        setIsVisible(true);
        // Focus on the first input after animation
        setTimeout(() => {
          if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
          }
        }, 100);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      // Reset immediately when closing
      setIsVisible(false);
      setOtp(["", "", "", "", "", ""]);
      setIsVerifying(false);
      setIsResending(false);
      setResendCooldown(0);
    }
  }, [open]);

  // Auto-verify when all digits are filled
  useEffect(() => {
    const otpString = otp.join("");
    if (otpString.length === 6 && /^\d{6}$/.test(otpString) && !isVerifying) {
      // Small delay to allow the last digit to be visible before verifying
      const timer = setTimeout(async () => {
        setIsVerifying(true);
        try {
          await onVerify(otpString);
          toastConfig.success(
            "Your recovery email has been updated successfully!"
          );
          // If verification succeeds, onVerify will handle closing the dialog
          // If it fails, we'll catch it and reset the state
        } catch (error) {
          // Reset verification state on error so user can try again
          setIsVerifying(false);
          setOtp(["", "", "", "", "", ""]);
          // Focus first input after error
          setTimeout(() => {
            if (inputRefs.current[0]) {
              inputRefs.current[0].focus();
            }
          }, 100);
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [otp, onVerify, isVerifying]);

  const handleChange = (index: number, value: string) => {
    // Don't allow changes while verifying
    if (isVerifying) return;
    // Only allow single digit
    if (value.length > 1) return;
    // Only allow numbers
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    // Handle backspace to go to previous input
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const pastedData = e.clipboardData.getData("text").trim();
    if (pastedData.length === 6 && /^\d+$/.test(pastedData)) {
      const newOtp = pastedData.split("");
      setOtp(newOtp);
      // Focus on the last input
      if (inputRefs.current[5]) {
        inputRefs.current[5].focus();
      }
    }
  };

  const handleVerify = async () => {
    if (isVerifying) return;
    const otpString = otp.join("");
    if (otpString.length === 6) {
      setIsVerifying(true);
      try {
        await onVerify(otpString);
        // If verification succeeds, onVerify will handle closing the dialog
      } catch (error) {
        // Reset verification state on error so user can try again
        setIsVerifying(false);
        setOtp(["", "", "", "", "", ""]);
        // Focus first input after error
        setTimeout(() => {
          if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
          }
        }, 300);
      }
    }
  };

  const handleBack = () => {
    setOtp(["", "", "", "", "", ""]);
    onBack();
  };

  // Handle resend cooldown timer
  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => {
        setResendCooldown((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  const handleResend = async () => {
    if (isResending || isVerifying || resendCooldown > 0) return;

    setIsResending(true);
    try {
      await onResend();
      // Reset OTP fields after successful resend
      setOtp(["", "", "", "", "", ""]);
      // Set 30 second cooldown
      setResendCooldown(30);
      // Focus first input
      setTimeout(() => {
        if (inputRefs.current[0]) {
          inputRefs.current[0].focus();
        }
      }, 100);
    } catch (error) {
      console.error("Failed to resend OTP:", error);
    } finally {
      setIsResending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-md"
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <div className="flex items-center gap-2 mb-4">
            <button
              onClick={handleBack}
              disabled={isVerifying}
              className="flex items-center gap-2 cursor-pointer text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="text-sm">Back</span>
            </button>
          </div>
          <DialogTitle className="text-left text-xl font-bold text-gray-900">
            OTP Verification
          </DialogTitle>
          <p className="text-sm text-gray-500 mt-2 text-left">
            Please enter the OTP sent to{" "}
            <span className="font-medium">{email}</span>
          </p>
        </DialogHeader>

        <div
          className={`space-y-6 py-4 transition-all duration-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          {/* OTP Input Fields */}
          <div
            className="flex justify-center gap-3"
            role="group"
            aria-label="OTP Verification Code"
          >
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  if (el) {
                    inputRefs.current[index] = el;
                  }
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={index === 0 ? handlePaste : undefined}
                disabled={isVerifying}
                className={`h-14 w-14 text-center text-2xl font-semibold border-2 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all ${
                  digit
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 bg-white"
                } ${isVerifying ? "opacity-60 cursor-not-allowed" : ""}`}
                aria-label={`OTP digit ${index + 1}`}
                aria-describedby="otp-description"
              />
            ))}
          </div>
          <p id="otp-description" className="sr-only">
            Enter the 6-digit verification code
          </p>

          {/* Loading/Verify Button */}
          <Button
            onClick={handleVerify}
            disabled={isVerifying || otp.join("").length !== 6}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-lg disabled:opacity-60 disabled:cursor-not-allowed"
            size="lg"
          >
            {isVerifying ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Verifying...
              </>
            ) : (
              "Verify"
            )}
          </Button>

          {/* Resend Link */}
          <div className="text-center">
            <span className="text-sm text-gray-600">Didn't receive Code? </span>
            {resendCooldown > 0 ? (
              <span className="text-sm text-gray-500">
                Resend in {resendCooldown}s
              </span>
            ) : (
              <button
                onClick={handleResend}
                disabled={isVerifying || isResending}
                className="text-sm text-blue-500 underline hover:text-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity cursor-pointer"
              >
                {isResending ? "Sending..." : "Resend"}
              </button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
