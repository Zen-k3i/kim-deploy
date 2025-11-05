"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

interface SecuritySettingsProps {
  recoveryEmail: string;
  passwordLastChanged?: string;
  onChangePassword: () => void;
  onChangeEmail: () => void;
}

export function SecuritySettings({
  recoveryEmail,
  passwordLastChanged,
  onChangePassword,
  onChangeEmail,
}: SecuritySettingsProps) {
  const { isAdmin } = useAuth();
  const router = useRouter();
  const handlePushRoute = (
    step: "currentPassword" | "change-email" | "otp" | null
  ) => {
    const url = `/profile?step=${step}`;
    router.push(url);
  };

  return (
    <Card className="bg-white border-0 shadow-none px-4">
      <CardContent>
        <div className="flex justify-between items-center pb-5 border-b border-gray-200">
          <h3 className="text-h5 font-semibold text-foreground dark:text-gray-100">
            Security Settings
          </h3>
        </div>

        <div className="space-y-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-p2 font-bold text-foreground dark:text-gray-300">
                Password
              </span>
              <span className="text-xs text-muted-foreground dark:text-gray-400 mt-1">
                {passwordLastChanged
                  ? `Last changed: ${passwordLastChanged}`
                  : "Set a strong password to protect your account"}
              </span>
            </div>
            <Button
              variant="outline"
              size="default"
              onClick={onChangePassword}
              className="w-38">
              Change Password
            </Button>
          </div>

          {isAdmin && (
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-foreground dark:text-gray-300 py-1">
                  Recovery Email
                </span>
                <span className="text-xs text-muted-foreground dark:text-gray-400">
                  {recoveryEmail}
                </span>
              </div>
              <Button
                variant="outline"
                size="default"
                onClick={() => {
                  handlePushRoute("currentPassword");
                  onChangeEmail();
                }}
                className="w-38">
                Change Email
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
