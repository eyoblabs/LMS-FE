"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const FALLBACK_COLORS = [
  "bg-[#30402C]",
  "bg-[#40572D]",
  "bg-[#556B3A]",
  "bg-[#687F5D]",
  "bg-[#B58127]",
  "bg-[#BD8E62]",
  "bg-[#A03527]",
  "bg-[#2F4A96]",
];

function fallbackColor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return FALLBACK_COLORS[hash % FALLBACK_COLORS.length];
}

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: string;
  className?: string;
}

export function Avatar({ src, alt, fallback = "?", className, ...props }: AvatarProps) {
  const initials = (fallback || "?")
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "?";

  return (
    <div
      className={cn(
        "relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full border-2 border-white shadow-sm",
        className,
      )}
      {...props}
    >
      {src ? (
        <Image
          src={src}
          alt={alt || fallback}
          fill
          className="object-cover"
          sizes="36px"
          loading="lazy"
        />
      ) : (
        <div
          className={cn(
            "flex h-full w-full items-center justify-center text-white text-xs font-bold",
            fallbackColor(fallback || "?"),
          )}
        >
          {initials}
        </div>
      )}
    </div>
  );
}

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  avatars: Array<{ src?: string; alt?: string; fallback: string }>;
  max?: number;
  className?: string;
  size?: "sm" | "md";
}

export function AvatarGroup({
  avatars,
  max = 3,
  className,
  size = "md",
  ...props
}: AvatarGroupProps) {
  const shown = avatars.slice(0, max);
  const remaining = Math.max(0, avatars.length - max);

  const sizeClass = size === "sm" ? "h-7 w-7" : "h-9 w-9";

  return (
    <div className={cn("flex items-center", className)} {...props}>
      {shown.map((a, i) => (
        <Avatar
          key={i}
          src={a.src}
          alt={a.alt}
          fallback={a.fallback}
          className={cn(sizeClass, i > 0 && "-ml-1.5")}
        />
      ))}

      {remaining > 0 && (
        <Avatar
          fallback={`+${remaining}`}
          className={cn(
            sizeClass,
            "bg-[#E3EBE1] text-[#3E5C38] border-2 border-white",
            shown.length > 0 && "-ml-1.5",
          )}
        />
      )}
    </div>
  );
}