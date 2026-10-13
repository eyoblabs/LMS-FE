"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Settings, LogOut, Globe, ChevronDown } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useI18n } from "@/i18n";

export function GemgamiProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { language, setLanguage, t } = useI18n();

  const displayName = user?.name || "Abebe Kebede";
  const email = user?.email || "reviewer@gubaye.org";
  const avatarUrl = user?.avatarUrl || user?.avatar;
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || "AK";

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEsc);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen]);

  const handleSignOut = async () => {
    setIsOpen(false);
    try {
      await logout();
    } catch {
      // Continue redirect on error
    }
    router.push("/login");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        className={`flex items-center gap-1.5 bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] rounded-full p-1 pl-1 pr-2.5 cursor-pointer hover:bg-gray-50 dark:hover:bg-[#2B3325] transition-colors ${
          isOpen ? "ring-2 ring-[#7B9860]/40" : ""
        }`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={t("gemgamiHeader.openUserMenu")}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <div className="w-7 h-7 rounded-full bg-[#1D2B20] text-white flex items-center justify-center text-xs font-bold overflow-hidden relative">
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
        <ChevronDown
          className={`w-3.5 h-3.5 text-gray-500 dark:text-[#A8AB9D] transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          className="absolute right-0 top-[calc(100%+8px)] w-56 bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] rounded-xl shadow-lg py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
          role="menu"
          aria-label={t("topbar.userMenu")}
        >
          {/* User Info Header */}
          <div className="px-4 py-2 border-b border-[#F2F1EA] dark:border-[#2A2F22] mb-1">
            <p className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD] truncate">
              {displayName}
            </p>
            <p className="text-[11px] text-[#77796E] dark:text-[#A8AB9D] truncate">
              {email}
            </p>
            <span className="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#D9A441]/15 text-[#8C6D1F] dark:text-[#F3DC9B] border border-[#D9A441]/30">
              {t("gemgamiSidebar.theologicalReviewer")}
            </span>
          </div>

          <Link
            href="/dashboard/gemgami/settings"
            className="flex items-center gap-3 w-full px-4 py-2 text-sm text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F5F4EE] dark:hover:bg-[#2B3325] transition-colors"
            onClick={() => setIsOpen(false)}
          >
            <User className="w-4 h-4 text-[#737669] dark:text-[#A8AB9D]" />
            <span>{t("topbar.myProfile")}</span>
          </Link>

          <Link
            href="/dashboard/gemgami/settings"
            className="flex items-center gap-3 w-full px-4 py-2 text-sm text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F5F4EE] dark:hover:bg-[#2B3325] transition-colors"
            onClick={() => setIsOpen(false)}
          >
            <Settings className="w-4 h-4 text-[#737669] dark:text-[#A8AB9D]" />
            <span>{t("topbar.settings")}</span>
          </Link>

          {/* Language Switcher */}
          <div className="px-4 py-2">
            <div className="flex items-center gap-3 mb-1.5">
              <Globe className="w-4 h-4 text-[#737669] dark:text-[#A8AB9D]" />
              <span className="text-xs text-[#737669] dark:text-[#A8AB9D] font-medium">
                {t("topbar.language")}
              </span>
            </div>
            <div className="flex items-center bg-[#F0F1E7] dark:bg-[#1C211A] p-0.5 rounded-full border border-[#E8E6DC] dark:border-[#333A2E]">
              <button
                type="button"
                className={`flex-1 px-2 py-0.5 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                  language === "en"
                    ? "bg-[#F1DFAF] dark:bg-[#3A4230] dark:text-[#F1DFAF] text-[#292907]"
                    : "text-gray-600 dark:text-[#A8AB9D] hover:text-gray-900 dark:hover:text-[#ECE9DD]"
                }`}
                onClick={() => setLanguage("en")}
                aria-pressed={language === "en"}
              >
                EN
              </button>
              <button
                type="button"
                className={`flex-1 px-2 py-0.5 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                  language === "am"
                    ? "bg-[#F1DFAF] dark:bg-[#3A4230] dark:text-[#F1DFAF] text-[#292907]"
                    : "text-gray-600 dark:text-[#A8AB9D] hover:text-gray-900 dark:hover:text-[#ECE9DD]"
                }`}
                onClick={() => setLanguage("am")}
                aria-pressed={language === "am"}
              >
                አማ
              </button>
            </div>
          </div>

          <div className="my-1 border-t border-[#E8E6DC] dark:border-[#333A2E]" />

          <button
            type="button"
            className="flex items-center gap-3 w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors cursor-pointer"
            onClick={handleSignOut}
          >
            <LogOut className="w-4 h-4 text-red-500" />
            <span>{t("topbar.signOut")}</span>
          </button>
        </div>
      )}
    </div>
  );
}
