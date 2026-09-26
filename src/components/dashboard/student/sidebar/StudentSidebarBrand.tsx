"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { X } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useI18n } from "@/i18n";

interface StudentSidebarBrandProps {
  effectiveCollapsed: boolean;
  isMobile?: boolean;
  onCloseMobile?: () => void;
  onToggleCollapse?: () => void;
}

export function StudentSidebarBrand({
  effectiveCollapsed,
  isMobile = false,
  onCloseMobile,
}: StudentSidebarBrandProps) {
  const user = useAuthStore((s) => s.user);
  const { t } = useI18n();
  const userName = user?.name || t("studentSidebar.portalName");
  return (
    <div
      className={`brand flex items-center border-b border-[#F2F1EA] dark:border-[#2A2F22] h-16 transition-all ${
        effectiveCollapsed ? "justify-center px-0" : "justify-between px-4"
      }`}
    >
      <Link
        href="/"
        title={t("common.goToLmsHome")}
        className={`flex items-center ${
          effectiveCollapsed ? "justify-center w-full" : "gap-3"
        } overflow-hidden group hover:opacity-90 transition-opacity`}
      >
        {/* Logo */}
        <div className="relative w-9 h-9 rounded-full bg-[#282906] shrink-0 flex items-center justify-center border border-[#D9A441]/40 overflow-hidden shadow-xs">
          <Image
            src="/assets/logo.png"
            alt={t("common.gubaeLmsLogo")}
            width={36}
            height={36}
            className="object-cover"
          />
        </div>

        {(!effectiveCollapsed || isMobile) && (
          <div className="brand-text overflow-hidden whitespace-nowrap">
            <b className="font-bricolage text-sm text-[#292907] dark:text-[#ECE9DD] block leading-tight tracking-tight">
              Gubae LMS
            </b>
            <span className="text-[10px] text-[#77796E] dark:text-[#A8AB9D] block font-medium truncate">
              {userName}
            </span>
          </div>
        )}
      </Link>

      {/* Mobile Close Button */}
      {isMobile && onCloseMobile && (
        <button
          type="button"
          onClick={onCloseMobile}
          className="p-1.5 rounded-lg text-[#77796E] dark:text-[#A8AB9D] hover:text-[#292907] dark:hover:text-[#ECE9DD] hover:bg-[#FAF9F3] dark:hover:bg-[#242B1F] transition-colors ml-auto cursor-pointer"
          aria-label={t("studentCommon.close")}
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
