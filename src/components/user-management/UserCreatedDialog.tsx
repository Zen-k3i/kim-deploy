// src/components/user-management/UserCreatedDialog.tsx
"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Copy, Mail, Check, Key, KeyRound } from "lucide-react";
import type { User } from "./types";
import Image from "next/image";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user?: User;
  tempPassword?: string;
}

export function UserCreatedDialog({
  open,
  onOpenChange,
  user,
  tempPassword,
}: Props) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPwd, setCopiedPwd] = useState(false);

  const copy = (text?: string, type?: "email" | "pwd") => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1200);
    } else if (type === "pwd") {
      setCopiedPwd(true);
      setTimeout(() => setCopiedPwd(false), 1200);
    }
  };

  const fullName = user ? `${user.firstName} ${user.lastName}` : "";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl p-8">
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-h4 font-extrabold tracking-tight">
            {tempPassword
              ? "User Created Successfully!"
              : "User Updated Successfully!"}
          </DialogTitle>
          <p className="text-p2 font-normal text-muted-foreground">
            Account is ready to use
          </p>
        </DialogHeader>

        <div className="flex items-center gap-4 py-4">
          <Avatar className="h-20 w-20 ">
            <AvatarImage src={user?.avatarUrl} alt={fullName} />
            <AvatarFallback>
              {user ? `${user.firstName[0]}${user.lastName[0]}` : "?"}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-1 px-2">
            <p className="text-h4 font-bold text-foreground">{fullName}</p>
            <p className="text-p2 font-normal text-muted-foreground">
              {user?.gender === "F" ? "Female" : "Male"}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Email row */}
          <div className="space-y-2">
            <label className="text-p2 font-bold text-foreground block">
              Email Address
            </label>
            {/* unified bordered group */}
            <div className="flex w-full items-stretch overflow-hidden rounded-md border border-input bg-background">
              <span className="inline-flex items-center px-3 text-light-grey-700">
                <Mail className="h-5 w-5" />
              </span>
              <Input
                readOnly
                value={user?.email ?? ""}
                className="h-11 flex-1 border-0 rounded-none focus-visible:ring-0 focus:outline-none shadow-none text-light-grey-700"
              />
            </div>
          </div>

          {/* Password row - show only when a temporary password exists (create flow) */}
          {tempPassword ? (
            <div className="space-y-2">
              <label className="text-p2 font-bold text-foreground block">
                Password
              </label>
              {/* unified bordered group */}
              <div className="flex w-full items-stretch overflow-hidden rounded-md border border-input bg-background">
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
                  value={tempPassword}
                  type="text"
                  className="h-11 flex-1 border-0 rounded-none focus-visible:ring-0 focus:outline-none shadow-none text-light-grey-700"
                />
                <Button
                  onClick={() => copy(tempPassword, "pwd")}
                  variant="ghost"
                  className={`h-11 rounded-none px-4 gap-2 border-0 cursor-pointer ${
                    copiedPwd
                      ? "bg-green-100 text-green-700"
                      : "bg-light-grey-600 hover:bg-pink-200 text-foreground"
                  }`}
                >
                  {copiedPwd ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  {copiedPwd ? "Copied" : "Copy"}
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
