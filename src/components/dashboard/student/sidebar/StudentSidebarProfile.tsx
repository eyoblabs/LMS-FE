"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Settings, LogOut } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useI18n } from "@/i18n";

export const StudentSidebarProfile = () => {
  const { user, logout } = useAuthStore();
  const { t } = useI18n();
  const [imgError, setImgError] = useState(false);
  const displayName = user?.name || t("studentHeader.studentFallbackName");
  const avatarUrl = user?.avatarUrl || user?.avatar;
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || "DT";

  return (
    <div className="p-3 border-t border-[#EAE8DD] dark:border-[#2C3325] mt-auto">
      <div className="flex items-center justify-between p-2 rounded-xl bg-[#F0EEE3] dark:bg-[#20271B] transition-colors">
        <Link href="/dashboard/settings" className="flex items-center gap-3 overflow-hidden group">
          <div className="w-8 h-8 rounded-full bg-[#1E251A] text-[#F3F4F0] flex items-center justify-center font-bold text-xs shrink-0 group-hover:ring-2 ring-[#D9A441] transition-all overflow-hidden relative">
            {avatarUrl && !imgError ? (
              <Image
                src={avatarUrl}
                alt={displayName}
                fill
                unoptimized
                className="object-cover rounded-full"
                onError={() => setImgError(true)}
              />
            ) : (
              initials
            )}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-semibold text-[#1C2018] dark:text-[#E8ECE2] truncate">
              {displayName}
            </span>
            <span className="text-[10px] text-[#787F6F] dark:text-[#9AA291] truncate">
              {t("studentSidebar.roleAndProgram")}
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-1 shrink-0 text-[#787F6F]">
          <Link
            href="/dashboard/settings"
            className="p-1 rounded-md hover:text-[#1C2018] dark:hover:text-white transition-colors"
            title={t("studentSidebar.settings")}
          >
            <Settings className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => logout()}
            className="p-1 rounded-md hover:text-[#D34B36] transition-colors"
            title={t("studentSidebar.logOut")}
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
