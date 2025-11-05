"use client";

import React, { useMemo, useState } from "react";
import { KeyRound, Copy, Check, Key, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import type { User } from "./types";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ResetPasswordDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user?: User;
  onGenerated?: (userId: string, newPassword: string) => Promise<void> | void;
}

function generateStrongPassword(length = 12): string {
  const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const lower = "abcdefghijkmnopqrstuvwxyz";
  const numbers = "23456789";
  const symbols = "!@#$%^&*()_+-=[]{}";
  const all = upper + lower + numbers + symbols;

  // Ensure at least one of each class
  const result: string[] = [
    upper[Math.floor(Math.random() * upper.length)],
    lower[Math.floor(Math.random() * lower.length)],
    numbers[Math.floor(Math.random() * numbers.length)],
    symbols[Math.floor(Math.random() * symbols.length)],
  ];

  for (let i = result.length; i < length; i++) {
    result.push(all[Math.floor(Math.random() * all.length)]);
  }

  // Simple shuffle
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result.join("");
}

export function ResetPasswordDialog({
  open,
  onOpenChange,
  user,
  onGenerated,
}: ResetPasswordDialogProps) {
  const [password, setPassword] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const userFullName = useMemo(
    () => (user ? `${user.firstName} ${user.lastName}` : ""),
    [user]
  );

  const handleGenerate = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    try {
      const next = generateStrongPassword();
      setPassword(next);
      const start = Date.now();
      if (user && onGenerated) await onGenerated(user.id, next);
      const minSpinnerMs = 600;
      const elapsed = Date.now() - start;
      if (elapsed < minSpinnerMs) {
        await new Promise((r) => setTimeout(r, minSpinnerMs - elapsed));
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (_) {
      // no-op
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl rounded-lg overflow-hidden">
        <DialogHeader>
          <DialogTitle className="text-[20px]">Reset Password</DialogTitle>
          <DialogDescription className="text-light-grey-900">Click "Generate" to create a new secure password for this account.</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div>
            <p className="text-lg font-semibold text-foreground">
              {userFullName}
            </p>
            <p className="text-light-grey-900">{user?.email}</p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Password
            </label>
            <div className="flex items-stretch gap-4 mt-2">
              <div className="flex w-full items-stretch overflow-hidden rounded-md border border-input bg-background flex-1">
                <span className="inline-flex items-center px-3">
                  <Image
                    src="/user-management/key.svg"
                    alt="Password"
                    width={18}
                    height={18}
                    className="opacity-70 brightness-0"
                    style={{
                      filter:
                        "invert(50%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(97%) contrast(88%)",
                    }}
                  />
                </span>
                <Input
                  readOnly
                  value={password}
                  type="text"
                  className="h-11 flex-1 border-0 rounded-none focus-visible:ring-0 shadow-none text-light-grey-700"
                />
                <Button
                  onClick={() => handleCopy()}
                  variant="ghost"
                  disabled={isGenerating || !password}
                  className={cn(
                    "h-11 rounded-none px-4 gap-2 border-0 cursor-pointer bg-gray-200 text-light-grey-700 hover:bg-gray-300 text-foreground",
                    isGenerating || !password
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  )}
                >
                  {copied ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  {copied ? "Copied" : "Copy"}
                </Button>
              </div>
              <Button
                onClick={handleGenerate}
                disabled={isGenerating}
                aria-busy={isGenerating}
                className={`disabled:opacity-70 disabled:cursor-not-allowed ${
                  isGenerating
                    ? "animate-pulse"
                    : ""
                }`}
              >
                {isGenerating ? (
                  <span className="inline-flex items-center">
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </span>
                ) : (
                  <span className="inline-flex items-center">
                    <KeyRound className="w-4 h-4 mr-2" />
                    Generate
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
