"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React from "react";
import userResponse from "@/lib/user.json";
import adminResponse from "@/lib/admin.json";
import { useAuth } from "@/hooks/useAuth";
import ProfileAvatar from "@/components/shared/ProfileAvatar";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isAdmin } = useAuth();

  // Choose dataset by role
  const selected = (
    isAdmin ? (adminResponse as unknown) : (userResponse as unknown)
  ) as {
    data?: {g
      profile_image_url?: string;
      first_name?: string;
      last_name?: string;
    };
  };
  const data = selected?.data || {};
  const DEFAULT_AVATAR = "/profile/default_profile.png";
  // Local reactive state that can be updated when profile changes elsewhere
  const [profileUrl, setProfileUrl] = React.useState<string>(
    data.profile_image_url && data.profile_image_url.trim()
      ? data.profile_image_url
      : DEFAULT_AVATAR
  );
  const [displayName, setDisplayName] = React.useState<string>(
    `${data.first_name ?? "User"} ${data.last_name ?? ""}`.trim() || "User"
  );
  const [avatarVersion, setAvatarVersion] = React.useState<number>(0);

  // Initialize from localStorage if available and subscribe to updates
  React.useEffect(() => {
    try {
      const stored =
        typeof window !== "undefined"
          ? localStorage.getItem("profile.data")
          : null;
      if (stored) {
        const p = JSON.parse(stored) as {
          firstName?: string;
          lastName?: string;
          avatarUrl?: string;
          updatedAt?: number;
        };
        setProfileUrl(
          p.avatarUrl && p.avatarUrl.trim() ? p.avatarUrl : DEFAULT_AVATAR
        );
        setDisplayName(
          `${p.firstName ?? "User"} ${p.lastName ?? ""}`.trim() || "User"
        );
        setAvatarVersion(p.updatedAt ?? Date.now());
      }
    } catch {}

    const handleStorage = (e: StorageEvent) => {
      if (e.key === "profile.data" && e.newValue) {
        try {
          const p = JSON.parse(e.newValue) as {
            firstName?: string;
            lastName?: string;
            avatarUrl?: string;
            updatedAt?: number;
          };
          setProfileUrl(
            p.avatarUrl && p.avatarUrl.trim() ? p.avatarUrl : DEFAULT_AVATAR
          );
          setDisplayName(
            `${p.firstName ?? "User"} ${p.lastName ?? ""}`.trim() || "User"
          );
          setAvatarVersion(p.updatedAt ?? Date.now());
        } catch {}
      }
    };
    const handleCustom = (e: Event) => {
      const ce = e as CustomEvent<{
        firstName?: string;
        lastName?: string;
        avatarUrl?: string;
        updatedAt?: number;
      }>;
      const p = ce.detail;
      if (p) {
        setProfileUrl(
          p.avatarUrl && p.avatarUrl.trim() ? p.avatarUrl : DEFAULT_AVATAR
        );
        setDisplayName(
          `${p.firstName ?? "User"} ${p.lastName ?? ""}`.trim() || "User"
        );
        setAvatarVersion(p.updatedAt ?? Date.now());
      }
    };
    window.addEventListener("storage", handleStorage);
    window.addEventListener("profile:updated", handleCustom as EventListener);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(
        "profile:updated",
        handleCustom as EventListener
      );
    };
  }, [DEFAULT_AVATAR]);

  // Keep navbar profile synced with role-based data when role changes
  React.useEffect(() => {
    const nextUrl =
      data.profile_image_url && data.profile_image_url.trim()
        ? data.profile_image_url
        : DEFAULT_AVATAR;
    const nextName =
      `${data.first_name ?? "User"} ${data.last_name ?? ""}`.trim() || "User";
    setProfileUrl(nextUrl);
    setDisplayName(nextName);
    setAvatarVersion((v) => v + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin]);

  // Extract title from pathname
  const getTitleFromPath = (path: string) => {
    // Remove leading slash and split by slash
    const segments = path.replace(/^\//, "").split("/");
    const firstSegment = segments[0];

    // Map route segments to display titles
    const titleMap: Record<string, string> = {
      dashboard: "Dashboard",
      chat: "Explore with AI",
      report: "Report",
      manage: "User Management",
      profile: "My Profile",
      forecast: "Forecast",
    };

    return titleMap[firstSegment] || "Dashboard";
  };

  const title = getTitleFromPath(pathname);
  return (
    <div className="flex h-16 items-center justify-between px-5 ">
      {/* <SidebarTrigger /> */}
      {title === "Explore with AI" ? (
        <h1 className="text-3xl font-semibold tracking-tight pl-11 inline-flex items-center gap-2">
          <span>
            Explore with <span className="text-primary-500">AI</span>
          </span>
          <Image src="/Emoji.svg" alt="AI" width={28} height={28} />
        </h1>
      ) : (
        <h1 className="text-3xl font-semibold tracking-tight pl-11">{title}</h1>
      )}
      <div className="flex items-center gap-4">
        <div
          className="flex items-center gap-4 cursor-pointer select-none"
          role="button"
          tabIndex={0}
          aria-label="Open profile"
          onClick={() => router.push("/profile")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") router.push("/profile");
          }}
        >
          <ProfileAvatar
            src={profileUrl}
            version={avatarVersion}
            alt={displayName}
            size={40}
          />
          <span className="font-medium">{displayName}</span>
        </div>
      </div>
    </div>
  );
}
