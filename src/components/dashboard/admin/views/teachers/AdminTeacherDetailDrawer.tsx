"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { X, Power, ShieldCheck, ShieldAlert, Sparkles } from "lucide-react";
import { AdminTeacherUser } from "@/types/admin/teacher";
import { AdminTeacherDrawerTabs, TeacherDrawerTab } from "./AdminTeacherDrawerTabs";
import { AdminUserAvatar } from "../../ui/AdminUserAvatar";
import { useI18n } from "@/i18n";
import type { TranslationKey } from "@/i18n";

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

  const handleToggleStatus = async () => {
    setIsUpdatingStatus(true);
    await onToggleStatus(teacher.id, !teacher.isActive);
    setIsUpdatingStatus(false);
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
    <div className="overlay-scope fixed inset-0 z-[99999] flex justify-end transition-all duration-300" onClick={onClose}>
      <div className="absolute inset-0 bg-black/20 backdrop-blur-md" style={{ backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }} />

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

        {/* Footer Actions */}
        <div className="p-4 border-t border-[#EFEEE7] dark:border-[#2A3424] bg-[#FAFAF6] dark:bg-[#1E271B] flex flex-col gap-2">
          <button type="button" onClick={handleToggleAi} disabled={isUpdatingAi} className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs ${teacher.isAiApproved ? "bg-[#F3EEDB] hover:bg-[#E7E0C5] text-[#6B4E12] border border-[#D9A441]/40" : "bg-[#D9A441] hover:bg-[#C29033] text-[#292907]"}`}>
            <Sparkles className="w-4 h-4" />
            {isUpdatingAi
              ? t("adminTeachers.drawer.ai.updating")
              : teacher.isAiApproved
                ? t("adminTeachers.drawer.ai.revoke")
                : teacher.aiAccessRequestedAt
                  ? t("adminTeachers.drawer.ai.approveRequest")
                  : t("adminTeachers.drawer.ai.grant")}
          </button>
          <button type="button" onClick={handleToggleApproval} disabled={isUpdatingApproval} className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs ${teacher.isApprovedTeacher ? "bg-[#30402C] hover:bg-[#3E5239] text-white" : "bg-[#40572D] hover:bg-[#30402C] text-white"}`}>
            {teacher.isApprovedTeacher ? <ShieldAlert className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
            {isUpdatingApproval
              ? t("adminTeachers.drawer.approval.updating")
              : teacher.isApprovedTeacher
                ? t("adminTeachers.drawer.approval.revoke")
                : t("adminTeachers.drawer.approval.approve")}
          </button>
          <button type="button" onClick={handleToggleStatus} disabled={isUpdatingStatus} className={`w-full py-2 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs ${teacher.isActive ? "bg-[#C53030] hover:bg-[#A82828] text-white" : "bg-[#285E2B] hover:bg-[#1F4B22] text-white"}`}>
            <Power className="w-3.5 h-3.5" />
            {isUpdatingStatus
              ? t("adminTeachers.drawer.status.updating")
              : teacher.isActive
                ? t("adminTeachers.drawer.status.suspend")
                : t("adminTeachers.drawer.status.activate")}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
