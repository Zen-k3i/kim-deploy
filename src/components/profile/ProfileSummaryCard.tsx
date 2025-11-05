import React, { useMemo, useRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ProfileAvatar from "@/components/shared/ProfileAvatar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProfileSummaryCardProps {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  joinedSince: string;
  avatarUrl?: string;
  onAvatarUpload?: (file: File) => Promise<void> | void;
  avatarVersion?: number | string;
}

export function ProfileSummaryCard({
  firstName,
  lastName,
  email,
  role,
  joinedSince,
  avatarUrl,
  onAvatarUpload,
  avatarVersion,
}: ProfileSummaryCardProps) {
  const fullName = useMemo(
    () => `${firstName} ${lastName}`.trim(),
    [firstName, lastName]
  );
  const initials = useMemo(
    () => `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase(),
    [firstName, lastName]
  );
  const DEFAULT_AVATAR = "/profile/kimheng_profile.png";

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <Card className="bg-white shadow-none border-0">
      <CardContent className="flex items-center gap-6 px-10 py-2">
        <div className="relative">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-0 m-0 border-0 bg-transparent"
            aria-label="Change profile image">
            <ProfileAvatar
              src={avatarUrl || DEFAULT_AVATAR}
              alt={fullName}
              size={96}
              version={avatarVersion}
              className="cursor-pointer hover:opacity-80 transition-opacity duration-300 shadow-sm"
            />
          </button>
          {onAvatarUpload && (
            <input
              id="profile-avatar-file-input"
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden cursor-pointer"
              aria-label="Upload profile image"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  onAvatarUpload(file);
                  e.currentTarget.value = ""; // allow re-selecting same file
                }
              }}
            />
          )}
        </div>
        <div className="flex flex-col gap-2 px-4">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            {fullName}
          </h3>
          <p className="text-sm text-muted-foreground dark:text-gray-400">
            {email}
          </p>
          <div className="flex gap-x-2">
            <p className="text-sm text-muted-foreground dark:text-gray-300">
              <span className="font-medium">Role:</span>{" "}
              <span className="text-foreground">{role}</span>
            </p>
            <p className="text-sm text-muted-foreground dark:text-gray-300">
              <span className="font-medium">Joined Since:</span>{" "}
              <span className="text-foreground">{joinedSince}</span>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
