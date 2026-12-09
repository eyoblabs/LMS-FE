"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { X, Power } from "lucide-react";
import { AdminStudentUser } from "@/types/admin/student";
import { AdminStudentDrawerTabs } from "./AdminStudentDrawerTabs";
import { AdminUserAvatar } from "../../ui/AdminUserAvatar";
import { Switch } from "@/components/ui/switch";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useI18n, type TranslationKey } from "@/i18n";
import { cn } from "@/lib/utils";

interface AdminStudentDetailDrawerProps {
  student: AdminStudentUser | null;
  isOpen: boolean;
  onClose: () => void;
  onToggleStatus: (id: string, nextStatus: boolean) => Promise<boolean>;
}

const emptySubscribe = () => () => {};

/** Tab ids stay stable so tab state never depends on translated text. */
const DRAWER_TABS = ["Progress", "Details", "Account"] as const;

const TAB_LABEL_KEY: Record<(typeof DRAWER_TABS)[number], TranslationKey> = {
  Progress: "adminUsers.tabProgress",
  Details: "adminUsers.tabDetails",
  Account: "adminUsers.tabAccount",
};

export function AdminStudentDetailDrawer({
  student,
  isOpen,
  onClose,
  onToggleStatus,
}: AdminStudentDetailDrawerProps) {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<(typeof DRAWER_TABS)[number]>("Progress");
  const [isUpdating, setIsUpdating] = useState(false);
  const [confirmSuspendOpen, setConfirmSuspendOpen] = useState(false);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  if (!mounted || !isOpen || !student) return null;

  const fullName = student.name?.trim() || `${student.firstName} ${student.lastName}`.trim() || student.email.split("@")[0];
  const initials = fullName.split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase() || "ST";

  const executeToggle = async () => {
    setIsUpdating(true);
    await onToggleStatus(student.id, !student.isActive);
    setIsUpdating(false);
    setConfirmSuspendOpen(false);
  };

  const handleToggle = () => {
    if (student.isActive) {
      setConfirmSuspendOpen(true);
      return;
    }
    void executeToggle();
  };

  return createPortal(
    <>
      <div
        className="overlay-scope fixed inset-0 z-[99990] flex justify-end transition-all duration-300"
        onClick={onClose}
      >
      {/* Blurred Backdrop matching Teacher portal */}
      <div
        className={cn("absolute inset-0 bg-black/20 backdrop-blur-md")}
      />

      {/* Slide-in Drawer from Right */}
      <div
        className="relative w-full max-w-sm sm:max-w-md bg-white dark:bg-[#182016] text-[#292907] dark:text-[#ECE9DD] shadow-2xl flex flex-col h-full z-10 transition-transform duration-300 ease-out border-l border-[#EFEEE7] dark:border-[#2C3826]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header matching Teacher portal */}
        <div className="px-5 py-4 border-b border-[#EFEEE7] dark:border-[#2A3424] flex items-center justify-between shrink-0 bg-[#FAFAF6] dark:bg-[#1E271B]">
          <h3 className="text-sm font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD] truncate max-w-[280px]">
            {fullName}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:text-[#292907] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
            title={t("adminCommon.close")}
            aria-label={t("adminCommon.close")}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Student Identity matching Teacher */}
        <div className="px-5 pt-4 pb-3 flex items-center gap-3 shrink-0">
          <AdminUserAvatar
            src={student.profilePicture}
            role="student"
            initials={initials}
            size="lg"
          />
          <div className="min-w-0 flex-1">
            <b className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD] block leading-tight truncate">
              {fullName}
            </b>
            <span className="text-xs text-[#77796E] dark:text-[#9DA694] truncate block">
              {student.email}
            </span>
          </div>
        </div>

        {/* Tab Bar matching Teacher */}
        <div className="px-5 border-b border-[#E8E6DC] dark:border-[#2A3424] flex gap-5 text-xs font-semibold shrink-0">
          {DRAWER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`pb-2.5 pt-1 transition-colors cursor-pointer relative ${
                activeTab === tab
                  ? "text-[#292907] dark:text-[#ECE9DD] font-bold"
                  : "text-[#77796E] dark:text-[#9DA694] hover:text-[#292907] dark:hover:text-[#ECE9DD]"
              }`}
            >
              {t(TAB_LABEL_KEY[tab])}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#292907] dark:bg-[#ECE9DD] rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-5">
          <AdminStudentDrawerTabs activeTab={activeTab} student={student} />
        </div>

        {/* Footer Action — Account Status Toggle */}
        <div className="p-4 border-t border-[#EFEEE7] dark:border-[#2A3424] bg-[#FAFAF6] dark:bg-[#1E271B]">
          <div className="flex items-center justify-between p-2.5 rounded-xl border border-[#EBE8DC] dark:border-[#2C3826] bg-white dark:bg-[#182115] shadow-2xs">
            <div className="flex items-center gap-2.5 min-w-0 pr-2">
              <div className={`p-1.5 rounded-lg shrink-0 ${student.isActive ? "bg-[#EAF1E7] dark:bg-[#202E1B] text-[#2C5228] dark:text-[#A9DEA5]" : "bg-[#FDE8E8] dark:bg-[#3B1E1E] text-[#C53030] dark:text-[#F87171]"}`}>
                <Power className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs font-bold text-[#1E281C] dark:text-[#ECE9DD] truncate">
                  {t("adminTeachers.account.accountStatus")}
                </span>
                <span className={`block text-[11px] font-semibold truncate ${student.isActive ? "text-[#2C5228] dark:text-[#A9DEA5]" : "text-[#C53030] dark:text-[#F87171]"}`}>
                  {student.isActive
                    ? t("adminTeachers.account.active")
                    : t("adminTeachers.account.suspended")}
                </span>
              </div>
            </div>
            <Switch
              checked={student.isActive}
              onCheckedChange={handleToggle}
              disabled={isUpdating}
              aria-label={t("adminTeachers.account.accountStatus")}
            />
          </div>
        </div>
      </div>
      </div>
      <ConfirmDialog
        open={confirmSuspendOpen}
        title={t("confirmSuspend.studentTitle")}
        highlightText={fullName}
        message={t("confirmSuspend.studentMessage")}
        confirmLabel={t("confirmSuspend.confirmBtn")}
        cancelLabel={t("confirmSuspend.cancelBtn")}
        isPending={isUpdating}
        onConfirm={() => void executeToggle()}
        onCancel={() => setConfirmSuspendOpen(false)}
      />
    </>,
    document.body
  );
}
