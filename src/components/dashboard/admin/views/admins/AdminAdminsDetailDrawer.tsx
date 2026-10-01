"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { X, Power, ShieldAlert } from "lucide-react";
import { AdminPortalUser } from "@/types/admin/adminUser";
import { AdminAdminsDrawerTabs, AdminDrawerTab } from "./AdminAdminsDrawerTabs";
import { useAuthStore } from "@/stores/authStore";
import { toast } from "sonner";
import { AdminUserAvatar } from "../../ui/AdminUserAvatar";
import { useI18n } from "@/i18n";
import type { TranslationKey } from "@/i18n";

/** Tab identifiers stay stable; only their labels are translated. */
const DRAWER_TAB_LABEL_KEY: Record<AdminDrawerTab, TranslationKey> = {
  Overview: "adminAdmins.drawer.tabs.overview",
  Details: "adminAdmins.drawer.tabs.details",
  Security: "adminAdmins.drawer.tabs.security",
};

interface AdminAdminsDetailDrawerProps {
  adminUser: AdminPortalUser | null;
  isOpen: boolean;
  onClose: () => void;
  onToggleStatus: (id: string, nextStatus: boolean) => Promise<boolean>;
}

const emptySubscribe = () => () => {};

export function AdminAdminsDetailDrawer({
  adminUser,
  isOpen,
  onClose,
  onToggleStatus,
}: AdminAdminsDetailDrawerProps) {
  const [activeTab, setActiveTab] = useState<AdminDrawerTab>("Overview");
  const [isUpdating, setIsUpdating] = useState(false);
  const currentUser = useAuthStore((s) => s.user);
  const { t } = useI18n();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  if (!mounted || !isOpen || !adminUser) return null;

  const fullName = adminUser.name?.trim() || `${adminUser.firstName} ${adminUser.lastName}`.trim() || adminUser.email.split("@")[0];
  const initials = fullName.split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase() || "AD";

  const isSelf = Boolean(
    currentUser &&
      (String(currentUser.id).trim() === String(adminUser.id).trim() ||
        (currentUser.email && currentUser.email.toLowerCase() === adminUser.email.toLowerCase()))
  );

  const handleToggle = async () => {
    if (isSelf && adminUser.isActive) {
      toast.error(t("adminAdmins.drawer.selfSuspendError"));
      return;
    }
    setIsUpdating(true);
    const ok = await onToggleStatus(adminUser.id, !adminUser.isActive);
    setIsUpdating(false);
    if (ok) {
      toast.success(
        adminUser.isActive
          ? t("adminAdmins.drawer.suspendedSuccess")
          : t("adminAdmins.drawer.activatedSuccess")
      );
    }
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
          <button type="button" onClick={onClose} className="w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:text-[#292907] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer" title={t("adminAdmins.drawer.close")}>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Identity */}
        <div className="px-5 pt-4 pb-3 flex items-center gap-3 shrink-0">
          <AdminUserAvatar
            src={adminUser.profilePicture}
            role="admin"
            name={fullName}
            initials={initials}
            size="lg"
          />
          <div className="min-w-0 flex-1">
            <b className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD] block leading-tight truncate">
              {fullName}
            </b>
            <span className="text-xs text-[#77796E] dark:text-[#9DA694] truncate block">{adminUser.email}</span>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="px-5 border-b border-[#E8E6DC] dark:border-[#2A3424] flex gap-5 text-xs font-semibold shrink-0">
          {(["Overview", "Details", "Security"] as const).map((tab) => (
            <button key={tab} type="button" onClick={() => setActiveTab(tab)} className={`pb-2.5 pt-1 transition-colors cursor-pointer relative ${activeTab === tab ? "text-[#292907] dark:text-[#ECE9DD] font-bold" : "text-[#77796E] dark:text-[#9DA694] hover:text-[#292907] dark:hover:text-[#ECE9DD]"}`}>
              {t(DRAWER_TAB_LABEL_KEY[tab])}
              {activeTab === tab && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#292907] dark:bg-[#ECE9DD] rounded-full" />}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          <AdminAdminsDrawerTabs activeTab={activeTab} adminUser={adminUser} />
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#EFEEE7] dark:border-[#2A3424] bg-[#FAFAF6] dark:bg-[#1E271B] space-y-2.5">
          {isSelf && adminUser.isActive && (
            <div className="p-2.5 rounded-xl bg-[#FFF8EB] dark:bg-[#2C2417] border border-[#F0D5A8] dark:border-[#4E3D22] text-[#9A6214] dark:text-[#EFC784] text-[11px] flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{t("adminAdmins.drawer.selfSuspendBlocked")}</span>
            </div>
          )}
          <button
            type="button"
            onClick={handleToggle}
            disabled={isUpdating || (isSelf && adminUser.isActive)}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs disabled:opacity-40 disabled:cursor-not-allowed ${
              adminUser.isActive
                ? "bg-[#C53030] hover:bg-[#A82828] text-white"
                : "bg-[#285E2B] hover:bg-[#1F4B22] text-white"
            }`}
          >
            <Power className="w-4 h-4" />
            {isUpdating
              ? t("adminAdmins.drawer.updating")
              : isSelf && adminUser.isActive
              ? t("adminAdmins.drawer.selfSuspendProhibited")
              : adminUser.isActive
              ? t("adminAdmins.drawer.suspendAccess")
              : t("adminAdmins.drawer.activateAccess")}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
