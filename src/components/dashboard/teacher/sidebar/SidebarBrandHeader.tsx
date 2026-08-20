"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { X } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";

interface SidebarBrandHeaderProps {
  effectiveCollapsed: boolean;
  isMobile?: boolean;
  onToggleCollapse?: () => void;
}

export function SidebarBrandHeader({
  effectiveCollapsed,
  isMobile = false,
  onToggleCollapse,
}: SidebarBrandHeaderProps) {
  const userName = useAuthStore((s) => s.user?.name ?? "Teacher");

  return (
    <div
      className={`brand flex items-center border-b border-[#F2F1EA] ${
        effectiveCollapsed ? "justify-center pt-12 pb-4 px-0" : "justify-between px-3 pt-12 pb-4"
      }`}
    >
      <Link
        href="/"
        className="flex items-center gap-3 overflow-hidden group hover:opacity-90 transition-opacity"
        title="Go to LMS Home"
      >
        {/* Logo */}
        <div className="relative w-9 h-9 rounded-full bg-[#282906] shrink-0 flex items-center justify-center border border-[#D9A441]/40 overflow-hidden shadow-xs">
          <Image
            src="/assets/logo.png"
            alt="Gubae LMS Logo"
            width={36}
            height={36}
            className="object-cover"
          />
        </div>

        {(!effectiveCollapsed || isMobile) && (
          <div className="brand-text overflow-hidden whitespace-nowrap">
            <b className="font-bricolage text-sm text-[#292907] block leading-tight tracking-tight">
              {userName}
            </b>
          </div>
        )}
      </Link>

      {/* Mobile Close Button */}
      {isMobile && onToggleCollapse && (
        <button
          type="button"
          onClick={onToggleCollapse}
          className="p-1.5 rounded-lg text-[#77796E] hover:text-[#292907] hover:bg-[#FAF9F3] transition-colors ml-auto cursor-pointer"
          title="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

