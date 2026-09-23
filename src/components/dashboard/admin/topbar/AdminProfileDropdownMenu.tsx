"use client";

import React from "react";
import { User, Settings, LogOut, Globe, ShieldCheck, HelpCircle, Sparkles } from "lucide-react";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";
import { ADMIN_TOUR_EVENT } from "../onboarding/adminTourSteps";

interface AdminProfileDropdownMenuProps {
  fullName: string;
  email: string;
  onClose: () => void;
  onSignOut: () => void;
  onOpenHelp: () => void;
}

export function AdminProfileDropdownMenu({
  fullName,
  email,
  onClose,
  onSignOut,
  onOpenHelp,
}: AdminProfileDropdownMenuProps) {
  const { setSection } = useAdminUIStore();
  const { language, setLanguage } = useI18n();

  return (
    <div className="absolute right-0 top-[calc(100%+8px)] w-60 bg-white dark:bg-[#1E251B] border border-[#E8E6DC] dark:border-[#333A2E] rounded-2xl shadow-xl py-2 z-50 animate-in fade-in duration-150 font-manrope">
      {/* USER INFO HEADER */}
      <div className="px-4 py-2 border-b border-[#F0EFEA] dark:border-[#2D3527]">
        <p className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD] truncate leading-tight">{fullName}</p>
        <p className="text-[11px] text-[#7A8272] dark:text-[#A8AB9D] truncate mt-0.5">{email}</p>
        <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-semibold text-[#304831] dark:text-[#93A68F] bg-[#E9F0E8] dark:bg-[#2A3727] px-2 py-0.5 rounded-full">
          <ShieldCheck className="w-3 h-3 text-[#D9A441]" />
          Super Administrator
        </span>
      </div>

      {/* QUICK LINKS */}
      <div className="py-1">
        <button
          type="button"
          onClick={() => { setSection("settings", "organization"); onClose(); }}
          className="flex items-center gap-3 w-full px-4 py-2 text-xs text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F5F4EE] dark:hover:bg-[#283224] transition-colors cursor-pointer"
        >
          <User className="w-3.5 h-3.5 text-[#737669] dark:text-[#A8AB9D]" />
          My Profile
        </button>
        <button
          type="button"
          onClick={() => { setSection("settings", "security"); onClose(); }}
          className="flex items-center gap-3 w-full px-4 py-2 text-xs text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F5F4EE] dark:hover:bg-[#283224] transition-colors cursor-pointer"
        >
          <Settings className="w-3.5 h-3.5 text-[#737669] dark:text-[#A8AB9D]" />
          System Settings
        </button>
        <button
          type="button"
          onClick={() => { onClose(); onOpenHelp(); }}
          className="flex items-center gap-3 w-full px-4 py-2 text-xs text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F5F4EE] dark:hover:bg-[#283224] transition-colors cursor-pointer"
        >
          <HelpCircle className="w-3.5 h-3.5 text-[#737669] dark:text-[#A8AB9D]" />
          Help Center & Guides
        </button>
        <button
          type="button"
          onClick={() => {
            onClose();
            window.dispatchEvent(new Event(ADMIN_TOUR_EVENT));
          }}
          className="flex items-center gap-3 w-full px-4 py-2 text-xs text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F5F4EE] dark:hover:bg-[#283224] transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
          Follow Along Tour
        </button>
      </div>

      {/* LANGUAGE SWITCHER */}
      <div className="px-4 py-2 border-t border-[#F0EFEA] dark:border-[#2D3527]">
        <div className="flex items-center gap-2 mb-1.5">
          <Globe className="w-3.5 h-3.5 text-[#737669] dark:text-[#A8AB9D]" />
          <span className="text-[11px] font-medium text-[#292907] dark:text-[#ECE9DD]">Language</span>
        </div>
        <div className="flex items-center bg-[#F0F1E7] dark:bg-[#151C12] p-0.5 rounded-full border border-[#E8E6DC] dark:border-[#333A2E]">
          <button
            type="button"
            className={cn(
              "flex-1 px-2 py-0.5 text-[11px] font-bold rounded-full transition-colors cursor-pointer",
              language === "en"
                ? "bg-white dark:bg-[#3A4532] text-[#292907] dark:text-[#F1DFAF] shadow-2xs"
                : "text-gray-600 dark:text-[#A8AB9D]"
            )}
            onClick={() => setLanguage("en")}
          >
            EN
          </button>
          <button
            type="button"
            className={cn(
              "flex-1 px-2 py-0.5 text-[11px] font-bold rounded-full transition-colors cursor-pointer",
              language === "am"
                ? "bg-white dark:bg-[#3A4532] text-[#292907] dark:text-[#F1DFAF] shadow-2xs"
                : "text-gray-600 dark:text-[#A8AB9D]"
            )}
            onClick={() => setLanguage("am")}
          >
            አማ
          </button>
        </div>
      </div>

      {/* SIGN OUT */}
      <div className="border-t border-[#F0EFEA] dark:border-[#2D3527] pt-1">
        <button
          type="button"
          onClick={onSignOut}
          className="flex items-center gap-2.5 w-full px-4 py-2 text-xs text-[#B83A38] hover:bg-[#FDF2F2] dark:hover:bg-[#352020] transition-colors font-medium cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign out
        </button>
      </div>
    </div>
  );
}
