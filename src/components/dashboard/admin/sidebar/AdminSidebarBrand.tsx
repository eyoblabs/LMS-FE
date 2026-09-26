"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { X } from "lucide-react";

import { useAuthStore } from "@/stores/authStore";
import { useI18n } from "@/i18n";

interface AdminSidebarBrandProps {
  effectiveCollapsed: boolean;
  isMobile?: boolean;
  onToggleCollapse?: () => void;
}

export function AdminSidebarBrand({
  effectiveCollapsed,
  isMobile = false,
  onToggleCollapse,
}: AdminSidebarBrandProps) {
  const { t } = useI18n();
  const user = useAuthStore((s) => s.user);
  const userName =
    user?.name?.trim() ||
    (user?.email
      ? user.email.split("@")[0]
      : t("adminShell.adminFallbackName"));

  return (
    <div
      className={`brand flex items-center border-b border-[#F2F1EA] dark:border-[#2A2F22] h-16 transition-all ${
        effectiveCollapsed ? "justify-center px-0" : "justify-between px-4"
      }`}
    >
      <Link
        href="/"
        className={`flex items-center ${
          effectiveCollapsed ? "justify-center w-full" : "gap-3"
        } overflow-hidden group hover:opacity-90 transition-opacity`}
        title={t("adminShell.goToLmsHome")}
      >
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
            <b
              className="font-bricolage text-sm text-[#292907] dark:text-[#ECE9DD] block leading-tight tracking-tight truncate max-w-[150px]"
              title={userName}
            >
              {userName}
            </b>
          </div>
        )}
      </Link>

      {isMobile && onToggleCollapse && (
        <button
          type="button"
          onClick={onToggleCollapse}
          className="p-1.5 rounded-lg text-[#77796E] dark:text-[#A8AB9D] hover:text-[#292907] dark:hover:text-[#ECE9DD] hover:bg-[#FAF9F3] dark:hover:bg-[#242B1F] transition-colors ml-auto cursor-pointer"
          title={t("adminShell.closeMenu")}
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
