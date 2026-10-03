"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { X, Power } from "lucide-react";
import { AdminGemgamiUser } from "@/types/admin/gemgami";
import { AdminGemgamiDrawerTabs, GemgamiDrawerTab } from "./AdminGemgamiDrawerTabs";
import { AdminUserAvatar } from "../../ui/AdminUserAvatar";
import { Switch } from "@/components/ui/switch";
import { useI18n, type TranslationKey } from "@/i18n";

interface AdminGemgamiDetailDrawerProps {
  reviewer: AdminGemgamiUser | null;
  isOpen: boolean;
  onClose: () => void;
  onToggleStatus: (id: string, nextStatus: boolean) => Promise<boolean>;
}

const emptySubscribe = () => () => {};

const DRAWER_TABS = ["Overview", "Details", "Account"] as const;

const TAB_LABEL_KEY: Record<GemgamiDrawerTab, TranslationKey> = {
  Overview: "adminCourses.tabOverview",
  Details: "adminUsers.tabDetails",
  Account: "adminUsers.tabAccount",
};

export function AdminGemgamiDetailDrawer({
  reviewer,
  isOpen,
  onClose,
  onToggleStatus,
}: AdminGemgamiDetailDrawerProps) {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<GemgamiDrawerTab>("Overview");
  const [isUpdating, setIsUpdating] = useState(false);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  if (!mounted || !isOpen || !reviewer) return null;

  const fullName = reviewer.name?.trim() || `${reviewer.firstName} ${reviewer.lastName}`.trim() || reviewer.email.split("@")[0];
  const initials = fullName.split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase() || "GM";

  const handleToggle = async () => {
    setIsUpdating(true);
    await onToggleStatus(reviewer.id, !reviewer.isActive);
    setIsUpdating(false);
  };

  return createPortal(
    <div className="overlay-scope fixed inset-0 z-[99999] flex justify-end transition-all duration-300" onClick={onClose}>
      <div className="absolute inset-0 bg-black/20 backdrop-blur-md" style={{ backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }} />

      <div className="relative w-full max-w-sm sm:max-w-md bg-white dark:bg-[#182016] text-[#292907] dark:text-[#ECE9DD] shadow-2xl flex flex-col h-full z-10 border-l border-[#EFEEE7] dark:border-[#2C3826]" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#EFEEE7] dark:border-[#2A3424] flex items-center justify-between shrink-0 bg-[#FAFAF6] dark:bg-[#1E271B]">
          <h3 className="text-sm font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD] truncate max-w-[280px]">
            {fullName}
          </h3>
          <button type="button" onClick={onClose} className="w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:text-[#292907] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer" title={t("adminCommon.close")} aria-label={t("adminCommon.close")}>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Identity */}
        <div className="px-5 pt-4 pb-3 flex items-center gap-3 shrink-0">
          <AdminUserAvatar
            src={reviewer.profilePicture}
            role="gemgami"
            initials={initials}
            size="lg"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              {reviewer.ordinationTitle && (
                <span className="text-[10px] font-bold px-1.5 py-0.2 bg-[#F1ECE0] dark:bg-[#342D21] text-[#916A19] dark:text-[#E4BA60] rounded">
                  {reviewer.ordinationTitle}
                </span>
              )}
              <b className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD] block leading-tight truncate">
                {fullName}
              </b>
            </div>
            <span className="text-xs text-[#77796E] dark:text-[#9DA694] truncate block">{reviewer.email}</span>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="px-5 border-b border-[#E8E6DC] dark:border-[#2A3424] flex gap-5 text-xs font-semibold shrink-0">
          {DRAWER_TABS.map((tab) => (
            <button key={tab} type="button" onClick={() => setActiveTab(tab)} className={`pb-2.5 pt-1 transition-colors cursor-pointer relative ${activeTab === tab ? "text-[#292907] dark:text-[#ECE9DD] font-bold" : "text-[#77796E] dark:text-[#9DA694] hover:text-[#292907] dark:hover:text-[#ECE9DD]"}`}>
              {t(TAB_LABEL_KEY[tab])}
              {activeTab === tab && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#292907] dark:bg-[#ECE9DD] rounded-full" />}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          <AdminGemgamiDrawerTabs activeTab={activeTab} reviewer={reviewer} />
        </div>

        {/* Footer — Account Status Toggle */}
        <div className="p-4 border-t border-[#EFEEE7] dark:border-[#2A3424] bg-[#FAFAF6] dark:bg-[#1E271B]">
          <div className="flex items-center justify-between p-2.5 rounded-xl border border-[#EBE8DC] dark:border-[#2C3826] bg-white dark:bg-[#182115] shadow-2xs">
            <div className="flex items-center gap-2.5 min-w-0 pr-2">
              <div className={`p-1.5 rounded-lg shrink-0 ${reviewer.isActive ? "bg-[#EAF1E7] dark:bg-[#202E1B] text-[#2C5228] dark:text-[#A9DEA5]" : "bg-[#FDE8E8] dark:bg-[#3B1E1E] text-[#C53030] dark:text-[#F87171]"}`}>
                <Power className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs font-bold text-[#1E281C] dark:text-[#ECE9DD] truncate">
                  {t("adminTeachers.tabs.account.accountStatus")}
                </span>
                <span className={`block text-[11px] font-semibold truncate ${reviewer.isActive ? "text-[#2C5228] dark:text-[#A9DEA5]" : "text-[#C53030] dark:text-[#F87171]"}`}>
                  {reviewer.isActive
                    ? t("adminTeachers.tabs.account.active")
                    : t("adminTeachers.tabs.account.suspended")}
                </span>
              </div>
            </div>
            <Switch
              checked={reviewer.isActive}
              onCheckedChange={handleToggle}
              aria-label={t("adminTeachers.tabs.account.accountStatus")}
            />
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
