"use client";

import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export type AdminRoleType = "student" | "teacher" | "gemgami" | "admin";

interface AdminUserAvatarProps {
  src?: string | null;
  role: AdminRoleType;
  initials: string;
  name?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const ONBOARDING_IMAGES: Record<AdminRoleType, string> = {
  student: "/assets/student.png",
  teacher: "/assets/teacher (2).png",
  gemgami: "/assets/teacher (2).png",
  admin: "/assets/admin.png",
};

const ROLE_BG: Record<AdminRoleType, string> = {
  student: "bg-[#E5E9E4] dark:bg-[#2A3826] text-[#293B27] dark:text-[#D5E0CC]",
  teacher: "bg-[#1D321F] dark:bg-[#2B3F2E] text-white",
  gemgami: "bg-[#3B2F1D] dark:bg-[#48371F] text-[#E8C88B]",
  admin: "bg-[#182319] dark:bg-[#223324] text-[#A2C799]",
};

const SIZE_MAP = {
  sm: { cls: "w-8 h-8 text-xs", px: 32 },
  md: { cls: "w-10 h-10 text-xs", px: 40 },
  lg: { cls: "w-11 h-11 text-sm", px: 44 },
};

export function AdminUserAvatar({
  src,
  role,
  initials,
  name,
  size = "sm",
  className,
}: AdminUserAvatarProps) {
  const [error, setError] = useState(false);
  const { cls, px } = SIZE_MAP[size];

  // 1. Uploaded user image if exists, 2. Onboarding role asset image
  const effectiveSrc = (src && src.trim().length > 0) ? src : ONBOARDING_IMAGES[role];

  if (error || !effectiveSrc) {
    return (
      <div className={cn(cls, "rounded-full flex items-center justify-center font-bold shrink-0 shadow-2xs select-none", ROLE_BG[role], className)}>
        {initials}
      </div>
    );
  }

  return (
    <div className={cn(cls, "relative rounded-full overflow-hidden shrink-0 shadow-2xs border border-[#EBE8DC]/60 dark:border-[#2C3826] bg-[#F4F3ED] dark:bg-[#1E2519]", className)}>
      <Image
        src={effectiveSrc}
        alt={name || ""}
        width={px}
        height={px}
        className="w-full h-full object-cover"
        onError={() => setError(true)}
      />
    </div>
  );
}
