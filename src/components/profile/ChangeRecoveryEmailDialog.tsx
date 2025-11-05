"use client";

import React, { useId, useMemo, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Resolver, useForm } from "react-hook-form";
import {
  currentPasswordSchema,
  emailSchema,
} from "@/lib/zod/personalInformationSchama";
import { ChangeRecoveryEmailFormData } from "@/types/profile";
import { zodResolver } from "@hookform/resolvers/zod";

interface ChangeRecoveryEmailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNext: (data: Record<string, unknown>) => void;
  onClose: () => void;
}

type Step = "currentPassword" | "change-email" | "otp";

export function ChangeRecoveryEmailDialog({
  open,
  onOpenChange,
  onNext,
  onClose,
}: ChangeRecoveryEmailDialogProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const stepParam = searchParams.get("step") as Step | null;

  const currentStep: Step = stepParam || "currentPassword"; // fallback if no query param
  const inputId = useId();
  const [isVisible, setIsVisible] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [savedPassword, setSavedPassword] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const activeSchema = useMemo(
    () =>
      currentStep === "currentPassword" ? currentPasswordSchema : emailSchema,
    [currentStep]
  );
  const activeResolver = useMemo(
    () =>
      zodResolver(
        activeSchema
      ) as unknown as Resolver<ChangeRecoveryEmailFormData>,
    [activeSchema]
  );
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<ChangeRecoveryEmailFormData>({
    resolver: activeResolver,
    defaultValues: {
      currentPassword: "",
      newEmail: "",
    },
  });

  const setStepParam = (step: Step | null) => {
    const params = new URLSearchParams(searchParams ?? undefined);
    if (step) {
      params.set("step", step);
    } else {
      params.delete("step");
    }
    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname);
  };

  const handleClose = () => {
    reset();
    setSavedPassword("");
    onClose();
    onOpenChange(false);
    setStepParam(null);
  };

  const handleBack = () => {
    if (currentStep === "currentPassword") {
      handleClose();
    } else if (currentStep === "change-email") {
      // Restore the saved password when going back
      reset({ currentPassword: savedPassword, newEmail: "" });
      setStepParam("currentPassword");
    } else if (currentStep === "otp") {
      setStepParam("change-email");
    }
  };

  const handleNext = async (data: ChangeRecoveryEmailFormData) => {
    setIsLoading(true);
    try {
      // Add a small delay to show loading state (simulate processing)
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (currentStep === "currentPassword") {
        // Save the password before moving to next step
        const password = data.currentPassword || "";
        setSavedPassword(password);
        onNext({ currentPassword: password });
        // Only clear newEmail, keep password for when user goes back
        reset({ currentPassword: password, newEmail: "" });
        setStepParam("change-email");
      } else if (currentStep === "change-email") {
        onNext({ newEmail: data.newEmail });
        setStepParam("otp");
      } else if (currentStep === "otp") {
        onNext(data as Record<string, unknown>);
        handleClose();
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Clear saved password when dialog closes or when opening fresh
  useEffect(() => {
    if (!open) {
      // Clear saved password when dialog closes
      setSavedPassword("");
      reset();
    } else if (open && currentStep === "currentPassword" && !savedPassword) {
      // Reset form when opening fresh (no saved password)
      reset({ currentPassword: "", newEmail: "" });
    }
  }, [open, currentStep, reset]);

  useEffect(() => {
    if (open) {
      // Add a small delay before showing content for smoother transition
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 150);
      return () => clearTimeout(timer);
    } else {
      // Reset immediately when closing
      setIsVisible(false);
      setShowPassword(false);
      setSavedPassword(""); // Ensure password is cleared when closing
      reset(); // Reset form
    }
  }, [open, reset]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-md"
        onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          {/* Only show back button on step 2 (change-email), not on step 1 (currentPassword) */}
          {currentStep !== "currentPassword" && (
            <div className="flex items-center gap-2 mb-4">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 cursor-pointer">
                <ArrowLeft className="h-5 w-5" />
                <span className="text-sm">Back</span>
              </button>
            </div>
          )}
          <DialogTitle className="text-left text-xl font-bold text-gray-900">
            Change Recovery Email
          </DialogTitle>
          <p className="text-sm text-gray-500 mt-2 text-left">
            {currentStep === "currentPassword"
              ? "Input your current password to proceed the reset of recovery email."
              : "Input your new email to proceed the reset of recovery email."}
          </p>
        </DialogHeader>

        <form
          id="change-recovery-email-form"
          onSubmit={handleSubmit(handleNext)}
          className={`space-y-4 py-4 transition-all duration-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}>
          <div className="space-y-2">
            <Label
              htmlFor={inputId}
              className="text-sm font-medium text-gray-700">
              {currentStep === "currentPassword"
                ? "Current Password"
                : "New Email"}
            </Label>

            {currentStep === "currentPassword" ? (
              <div className="relative">
                <Input
                  key={currentStep}
                  {...register("currentPassword")}
                  id={inputId}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter current password"
                  disabled={isLoading}
                  className="w-full rounded-lg pr-10 disabled:opacity-50 disabled:cursor-not-allowed"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label={showPassword ? "Hide password" : "Show password"}>
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            ) : (
              <Input
                key={currentStep}
                {...register("newEmail")}
                id={inputId}
                type="email"
                placeholder="name@example.com"
                disabled={isLoading}
                className="w-full rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                autoComplete="email"
              />
            )}

            {(() => {
              const isPasswordStep = currentStep === "currentPassword";
              const msg = isPasswordStep
                ? errors?.currentPassword?.message
                : errors?.newEmail?.message;
              return msg ? <p className="text-red-500 text-sm">{msg}</p> : null;
            })()}
          </div>
        </form>

        <div className="flex justify-end gap-3">
          <Button
            variant="default"
            size="default"
            type="submit"
            form="change-recovery-email-form"
            disabled={isLoading}
            className="disabled:opacity-70 disabled:cursor-not-allowed">
            {isLoading ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                {currentStep === "currentPassword"
                  ? "Verifying..."
                  : currentStep === "change-email"
                  ? "Processing..."
                  : "Verifying..."}
              </span>
            ) : (
              "Next"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
