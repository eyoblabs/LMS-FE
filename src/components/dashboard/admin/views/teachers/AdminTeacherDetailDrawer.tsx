"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { X, Power, ShieldCheck, ShieldAlert, Sparkles } from "lucide-react";
import { AdminTeacherUser } from "@/types/admin/teacher";
import { AdminTeacherDrawerTabs, TeacherDrawerTab } from "./AdminTeacherDrawerTabs";
import { AdminUserAvatar } from "../../ui/AdminUserAvatar";
import { Switch } from "@/components/ui/switch";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useI18n } from "@/i18n";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/utils";

/** Tab identifiers stay stable for state; only their labels are localized. */
const DRAWER_TAB_LABEL_KEY: Record<TeacherDrawerTab, TranslationKey> = {
  Overview: "adminTeachers.drawer.tabs.overview",
  Details: "adminTeachers.drawer.tabs.details",
  Account: "adminTeachers.drawer.tabs.account",
};

interface AdminTeacherDetailDrawerProps {
  teacher: AdminTeacherUser | null;
  isOpen: boolean;
  onClose: () => void;
  onToggleStatus: (id: string, nextStatus: boolean) => Promise<boolean>;
  onApprove: (id: string, isApproved: boolean) => Promise<boolean>;
  onApproveAi: (id: string, isAiApproved: boolean) => Promise<boolean>;
}

const emptySubscribe = () => () => {};

export function AdminTeacherDetailDrawer({
  teacher,
  isOpen,
  onClose,
  onToggleStatus,
  onApprove,
  onApproveAi,
}: AdminTeacherDetailDrawerProps) {
  const [activeTab, setActiveTab] = useState<TeacherDrawerTab>("Overview");
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [confirmSuspendOpen, setConfirmSuspendOpen] = useState(false);
  const [isUpdatingApproval, setIsUpdatingApproval] = useState(false);
  const [isUpdatingAi, setIsUpdatingAi] = useState(false);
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

  if (!mounted || !isOpen || !teacher) return null;

  const fullName = teacher.name?.trim() || `${teacher.firstName} ${teacher.lastName}`.trim() || teacher.email.split("@")[0];
  const initials = fullName.split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase() || "TR";

  const executeToggleStatus = async () => {
    setIsUpdatingStatus(true);
    await onToggleStatus(teacher.id, !teacher.isActive);
    setIsUpdatingStatus(false);
    setConfirmSuspendOpen(false);
  };

  const handleToggleStatus = () => {
    if (teacher.isActive) {
      setConfirmSuspendOpen(true);
      return;
    }
    void executeToggleStatus();
  };

  const handleToggleApproval = async () => {
    setIsUpdatingApproval(true);
    await onApprove(teacher.id, !teacher.isApprovedTeacher);
    setIsUpdatingApproval(false);
  };

  const handleToggleAi = async () => {
    setIsUpdatingAi(true);
    await onApproveAi(teacher.id, !teacher.isAiApproved);
    setIsUpdatingAi(false);
  };

  return createPortal(
    <>
      <div className="overlay-scope fixed inset-0 z-[99990] flex justify-end transition-all duration-300" onClick={onClose}>
      <div className={cn("absolute inset-0 bg-black/20 backdrop-blur-md")} />

      <div className="relative w-full max-w-sm sm:max-w-md bg-white dark:bg-[#182016] text-[#292907] dark:text-[#ECE9DD] shadow-2xl flex flex-col h-full z-10 border-l border-[#EFEEE7] dark:border-[#2C3826]" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#EFEEE7] dark:border-[#2A3424] flex items-center justify-between shrink-0 bg-[#FAFAF6] dark:bg-[#1E271B]">
          <h3 className="text-sm font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD] truncate max-w-[280px]">
            {fullName}
          </h3>
          <button type="button" onClick={onClose} className="w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:text-[#292907] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer" title={t("adminTeachers.drawer.close")}>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Identity */}
        <div className="px-5 pt-4 pb-3 flex items-center gap-3 shrink-0">
          <AdminUserAvatar src={teacher.profilePicture} role="teacher" name={fullName} initials={initials} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              {teacher.ordinationTitle && (
                <span className="text-[10px] font-bold px-1.5 py-0.2 bg-[#F1ECE0] dark:bg-[#342D21] text-[#916A19] dark:text-[#E4BA60] rounded">
                  {teacher.ordinationTitle}
                </span>
              )}
              <b className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD] block leading-tight truncate">
                {fullName}
              </b>
            </div>
            <span className="text-xs text-[#77796E] dark:text-[#9DA694] truncate block">{teacher.email}</span>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="px-5 border-b border-[#E8E6DC] dark:border-[#2A3424] flex gap-5 text-xs font-semibold shrink-0">
          {(["Overview", "Details", "Account"] as const).map((tab) => (
            <button key={tab} type="button" onClick={() => setActiveTab(tab)} className={`pb-2.5 pt-1 transition-colors cursor-pointer relative ${activeTab === tab ? "text-[#292907] dark:text-[#ECE9DD] font-bold" : "text-[#77796E] dark:text-[#9DA694] hover:text-[#292907] dark:hover:text-[#ECE9DD]"}`}>
              {t(DRAWER_TAB_LABEL_KEY[tab])}
              {activeTab === tab && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#292907] dark:bg-[#ECE9DD] rounded-full" />}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-5">
          <AdminTeacherDrawerTabs activeTab={activeTab} teacher={teacher} />
        </div>

        {/* Footer Actions — Quick Permissions & Status Toggles */}
        <div className="p-4 border-t border-[#EFEEE7] dark:border-[#2A3424] bg-[#FAFAF6] dark:bg-[#1E271B] flex flex-col gap-2">
          {/* AI Suite Access Toggle */}
          <div className="flex items-center justify-between p-2.5 rounded-xl border border-[#EBE8DC] dark:border-[#2C3826] bg-white dark:bg-[#182115] shadow-2xs">
            <div className="flex items-center gap-2.5 min-w-0 pr-2">
              <div className="p-1.5 rounded-lg bg-[#FDF8E7] dark:bg-[#2C2714] text-[#B8852D] dark:text-[#E5B85E] shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs font-bold text-[#1E281C] dark:text-[#ECE9DD] truncate">
                  {t("adminTeachers.account.aiSuiteTitle")}
                </span>
                <span className="block text-[11px] text-[#7A8272] dark:text-[#9DA694] truncate">
                  {teacher.isAiApproved
                    ? t("adminTeachers.account.aiEnabled")
                    : t("adminTeachers.account.aiRequiresApproval")}
                </span>
              </div>
            </div>
            <Switch
              checked={!!teacher.isAiApproved}
              onCheckedChange={handleToggleAi}
              aria-label={t("adminTeachers.account.aiSuiteTitle")}
            />
          </div>

          {/* Teaching Accreditation Toggle */}
          <div className="flex items-center justify-between p-2.5 rounded-xl border border-[#EBE8DC] dark:border-[#2C3826] bg-white dark:bg-[#182115] shadow-2xs">
            <div className="flex items-center gap-2.5 min-w-0 pr-2">
              <div className="p-1.5 rounded-lg bg-[#EAF1E7] dark:bg-[#202E1B] text-[#2C5228] dark:text-[#A9DEA5] shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs font-bold text-[#1E281C] dark:text-[#ECE9DD] truncate">
                  {t("adminTeachers.account.accreditationStatus")}
                </span>
                <span className="block text-[11px] text-[#7A8272] dark:text-[#9DA694] truncate">
                  {teacher.isApprovedTeacher
                    ? t("adminTeachers.account.approved")
                    : t("adminTeachers.account.pendingApproval")}
                </span>
              </div>
            </div>
            <Switch
              checked={teacher.isApprovedTeacher}
              onCheckedChange={handleToggleApproval}
              aria-label={t("adminTeachers.account.accreditationStatus")}
            />
          </div>

          {/* Account Status Toggle (Active / Suspended) */}
          <div className="flex items-center justify-between p-2.5 rounded-xl border border-[#EBE8DC] dark:border-[#2C3826] bg-white dark:bg-[#182115] shadow-2xs">
            <div className="flex items-center gap-2.5 min-w-0 pr-2">
              <div className={`p-1.5 rounded-lg shrink-0 ${teacher.isActive ? "bg-[#EAF1E7] dark:bg-[#202E1B] text-[#2C5228] dark:text-[#A9DEA5]" : "bg-[#FDE8E8] dark:bg-[#3B1E1E] text-[#C53030] dark:text-[#F87171]"}`}>
                <Power className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs font-bold text-[#1E281C] dark:text-[#ECE9DD] truncate">
                  {t("adminTeachers.account.accountStatus")}
                </span>
                <span className={`block text-[11px] font-semibold truncate ${teacher.isActive ? "text-[#2C5228] dark:text-[#A9DEA5]" : "text-[#C53030] dark:text-[#F87171]"}`}>
                  {teacher.isActive
                    ? t("adminTeachers.account.active")
                    : t("adminTeachers.account.suspended")}
                </span>
              </div>
            </div>
            <Switch
              checked={teacher.isActive}
              onCheckedChange={handleToggleStatus}
              disabled={isUpdatingStatus}
              aria-label={t("adminTeachers.account.accountStatus")}
            />
          </div>
        </div>
      </div>
    </div>
    <ConfirmDialog
      open={confirmSuspendOpen}
      title={t("confirmSuspend.teacherTitle")}
      highlightText={fullName}
      message={t("confirmSuspend.teacherMessage")}
      confirmLabel={t("confirmSuspend.confirmBtn")}
      cancelLabel={t("confirmSuspend.cancelBtn")}
      isPending={isUpdatingStatus}
      onConfirm={() => void executeToggleStatus()}
      onCancel={() => setConfirmSuspendOpen(false)}
    />
    </>,
    document.body
  );
}
