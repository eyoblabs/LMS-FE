"use client";

import React from "react";

interface StudentAvatarProps {
  initials: string;
  bgClass?: string;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: "w-7 h-7 text-[10px]",
  md: "w-10 h-10 text-xs",
  lg: "w-12 h-12 text-sm",
};

export function StudentAvatar({
  initials,
  bgClass = "bg-[#293728] text-white",
  size = "sm",
}: StudentAvatarProps) {
  return (
    <span
      className={`${sizeMap[size]} rounded-full ${bgClass} font-bold flex items-center justify-center shrink-0`}
    >
      {initials}
    </span>
  );
}
