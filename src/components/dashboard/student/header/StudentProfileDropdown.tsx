"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { User, Settings, LogOut, Globe, ChevronDown } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useI18n } from "@/i18n";

export function StudentProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { user, logout } = useAuthStore();
  const { language, setLanguage, t } = useI18n();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const studentName = user?.name || t("studentHeader.studentFallbackName");
  const avatarUrl = user?.avatarUrl || user?.avatar;
  const userInitials = studentName
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || "DT";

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
      // Fallback
    }
    window.location.href = "/login";
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        className={`flex items-center gap-1 bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] rounded-full p-1 pl-1 pr-2.5 cursor-pointer hover:bg-gray-50 dark:hover:bg-[#2B3325] transition-colors ${
          isOpen ? "ring-2 ring-[#7B9860]/40" : ""
        }`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={t("studentHeader.openUserMenu")}
        aria-expanded={isOpen}
      >
        <div className="w-7 h-7 rounded-full bg-[#1D2B20] text-white flex items-center justify-center text-xs font-bold overflow-hidden relative">
          {avatarUrl && !imgError ? (
            <Image
              src={avatarUrl}
              alt={studentName}
              fill
              unoptimized
              className="object-cover rounded-full"
              onError={() => setImgError(true)}
            />
          ) : (
            userInitials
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
          className="absolute right-0 top-[calc(100%+8px)] w-52 bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] rounded-xl shadow-lg py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
          role="menu"
        >
          <Link
            href="/dashboard/settings"
            className="flex items-center gap-3 w-full px-4 py-2 text-sm text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F5F4EE] dark:hover:bg-[#2B3325] transition-colors"
            onClick={() => setIsOpen(false)}
          >
            <User className="w-4 h-4 text-[#737669] dark:text-[#A8AB9D]" />
            <span>{t("studentHeader.myProfile")}</span>
          </Link>

          <Link
            href="/dashboard/settings"
            className="flex items-center gap-3 w-full px-4 py-2 text-sm text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F5F4EE] dark:hover:bg-[#2B3325] transition-colors"
            onClick={() => setIsOpen(false)}
          >
            <Settings className="w-4 h-4 text-[#737669] dark:text-[#A8AB9D]" />
            <span>{t("studentHeader.settingsLabel")}</span>
          </Link>

          {/* Language Switcher */}
          <div className="px-4 py-2">
            <div className="flex items-center gap-3 mb-1.5">
              <Globe className="w-4 h-4 text-[#737669] dark:text-[#A8AB9D]" />
              <span className="text-xs text-[#737669] dark:text-[#A8AB9D] font-medium">
                {t("studentHeader.languageName")}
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
                aria-label={t("lang.english")}
              >
                {t("studentHeader.badgeEnglish")}
              </button>
              <button
                type="button"
                className={`flex-1 px-2 py-0.5 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                  language === "am"
                    ? "bg-[#F1DFAF] dark:bg-[#3A4230] dark:text-[#F1DFAF] text-[#292907]"
                    : "text-gray-600 dark:text-[#A8AB9D] hover:text-gray-900 dark:hover:text-[#ECE9DD]"
                }`}
                onClick={() => setLanguage("am")}
                aria-label={t("lang.amharic")}
              >
                {t("studentHeader.badgeAmharicShort")}
              </button>
            </div>
          </div>

          <div className="my-1 border-t border-[#E8E6DC] dark:border-[#333A2E]" />

          <button
            type="button"
            className="flex items-center gap-3 w-full px-4 py-2 text-sm text-[#C84B31] hover:bg-[#FDF2F0] dark:hover:bg-[#331C1A] transition-colors cursor-pointer"
            onClick={handleSignOut}
          >
            <LogOut className="w-4 h-4 text-[#C84B31]" />
            <span>{t("studentHeader.signOut")}</span>
          </button>
        </div>
      )}
    </div>
  );
}
