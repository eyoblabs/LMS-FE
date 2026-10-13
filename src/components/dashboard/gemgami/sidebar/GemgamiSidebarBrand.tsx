"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, X } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

interface GemgamiSidebarBrandProps {
  effectiveCollapsed: boolean;
  isMobile?: boolean;
  onCloseMobile?: () => void;
  onToggleCollapse?: () => void;
}

export function GemgamiSidebarBrand({
  effectiveCollapsed,
  isMobile = false,
  onCloseMobile,
  onToggleCollapse,
}: GemgamiSidebarBrandProps) {
  const { t } = useI18n();
  const user = useAuthStore((s) => s.user);
  const userName = user?.name || (user?.email ? user.email.split("@")[0] : "Reviewer");

  return (
    <div
      className={cn(
        "brand flex items-center border-b border-[#F2F1EA] dark:border-[#2A2F22] h-16 transition-all",
        effectiveCollapsed ? "justify-center px-0" : "justify-between px-4"
      )}
    >
      <Link
        href="/dashboard/gemgami"
        className={cn(
          "flex items-center overflow-hidden group hover:opacity-90 transition-opacity",
          effectiveCollapsed ? "justify-center w-full" : "gap-3"
        )}
      >
        <div className="relative w-9 h-9 rounded-full bg-[#282906] shrink-0 flex items-center justify-center border border-[#D9A441]/40 overflow-hidden shadow-xs">
          <Image
            src="/assets/logo.png"
            alt="Gubae LMS"
            width={36}
            height={36}
            className="object-cover"
          />
        </div>

        {(!effectiveCollapsed || isMobile) && (
          <div className="overflow-hidden whitespace-nowrap">
            <b className="font-bricolage text-sm text-[#292907] dark:text-[#ECE9DD] block leading-tight tracking-tight">
              Gubae LMS
            </b>
            <span className="text-[10px] text-[#8C6D1F] dark:text-[#D9A441] block font-semibold truncate tracking-normal">
              {userName}
            </span>
          </div>
        )}
      </Link>

      {isMobile ? (
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label={t("gemgamiSidebar.logOut")}
          className="p-1.5 rounded-lg text-[#5A6B52] dark:text-[#93A085] hover:bg-[#F2F1EA] dark:hover:bg-[#2A2F22] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      ) : (
        !effectiveCollapsed && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={t("gemgamiSidebar.collapsedCollapseTooltip")}
            className="p-1.5 rounded-lg text-[#5A6B52] dark:text-[#93A085] hover:bg-[#F2F1EA] dark:hover:bg-[#2A2F22] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )
      )}
    </div>
  );
}
