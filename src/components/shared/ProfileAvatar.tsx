"use client";

import React from "react";
import NextImage from "next/image";
import { cn } from "@/lib/utils";

type ProfileAvatarProps = {
  src?: string | null;
  alt: string;
  size?: number; // pixel size for width/height
  className?: string;
  roundedClassName?: string; // override rounded class if needed
  version?: number | string; // cache-busting or change token
};

const DEFAULT_AVATAR = "/profile/default_profile.png";

export function ProfileAvatar({
  src,
  alt,
  size = 40,
  className,
  roundedClassName,
  version,
}: ProfileAvatarProps) {
  const [imgSrc, setImgSrc] = React.useState<string>(
    src && src.trim() ? src : DEFAULT_AVATAR
  );

  React.useEffect(() => {
    const base = src && src.trim() ? src : DEFAULT_AVATAR;
    const lower = base.toLowerCase();
    const isDataUrl = lower.startsWith("data:");
    const isBlobOrHttp =
      lower.startsWith("http://") ||
      lower.startsWith("https://") ||
      lower.startsWith("blob:") ||
      lower.startsWith("/");

    const withVersion =
      !isDataUrl && isBlobOrHttp && version !== undefined && version !== null
        ? `${base}${base.includes("?") ? "&" : "?"}v=${version}`
        : base;

    setImgSrc(withVersion);
  }, [src, version]);

  return (
    <NextImage
      key={imgSrc}
      src={imgSrc}
      alt={alt || "User"}
      width={size}
      height={size}
      sizes={`${size}px`}
      style={{ width: size, height: size }}
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
      className={cn(
        "object-cover select-none",
        roundedClassName ?? "rounded-full",
        className
      )}
      unoptimized
      onError={() => setImgSrc(DEFAULT_AVATAR)}
    />
  );
}

export default ProfileAvatar;
