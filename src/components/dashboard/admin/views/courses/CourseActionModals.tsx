"use client";

import React, { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, Ban, Archive, RotateCcw, Sparkles } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { AdminCourse } from "@/types/admin/courses";
import { useI18n } from "@/i18n";

interface CourseActionModalsProps {
  activeModal: {
    type: "publish" | "unpublish" | "archive" | "restore" | "approve" | "assignGemgami" | null;
    course: AdminCourse | null;
  };
  isLoading: boolean;
  onClose: () => void;
  onConfirmPublish: (id: string) => Promise<boolean>;
  onConfirmUnpublish: (id: string) => Promise<boolean>;
  onConfirmArchive: (id: string) => Promise<boolean>;
  onConfirmRestore: (id: string) => Promise<boolean>;
  onConfirmApprove: (id: string) => Promise<boolean>;
}

const emptySubscribe = () => () => {};

export function CourseActionModals({
  activeModal,
  isLoading,
  onClose,
  onConfirmPublish,
  onConfirmUnpublish,
  onConfirmArchive,
  onConfirmRestore,
  onConfirmApprove,
}: CourseActionModalsProps) {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const { t } = useI18n();
  const { type, course } = activeModal;
  if (!mounted || !type || !course) return null;

  const primaryBtnClass =
    "bg-[#30402C] hover:bg-[#3D5238] text-white dark:bg-[#ECE9DD] dark:text-[#1E281C] dark:hover:bg-[#DFDACB] shadow-xs";

  const courseTitle = course.title;
  const desc = (key: Parameters<typeof t>[0]) => t(key, { title: courseTitle });

  const configs: Record<
    string,
    {
      title: string;
      description: string;
      confirmText: string;
      icon: React.ComponentType<{ className?: string }>;
      action: () => Promise<boolean>;
    }
  > = {
    publish: {
      title: t("adminCourses.modalPublishTitle"),
      description: desc("adminCourses.modalPublishDesc"),
      confirmText: t("adminCourses.publishToLive"),
      icon: CheckCircle2,
      action: async () => {
        const res = await onConfirmPublish(course.id);
        if (res) onClose();
        return res;
      },
    },
    unpublish: {
      title: t("adminCourses.modalUnpublishTitle"),
      description: desc("adminCourses.modalUnpublishDesc"),
      confirmText: t("adminCourses.confirmTakeOffline"),
      icon: Ban,
      action: async () => {
        const res = await onConfirmUnpublish(course.id);
        if (res) onClose();
        return res;
      },
    },
    archive: {
      title: t("adminCourses.modalArchiveTitle"),
      description: desc("adminCourses.modalArchiveDesc"),
      confirmText: t("adminCourses.archiveCourse"),
      icon: Archive,
      action: async () => {
        const res = await onConfirmArchive(course.id);
        if (res) onClose();
        return res;
      },
    },
    restore: {
      title: t("adminCourses.modalRestoreTitle"),
      description: desc("adminCourses.modalRestoreDesc"),
      confirmText: t("adminCourses.restoreCourse"),
      icon: RotateCcw,
      action: async () => {
        const res = await onConfirmRestore(course.id);
        if (res) onClose();
        return res;
      },
    },
    approve: {
      title: t("adminCourses.modalApproveTitle"),
      description: desc("adminCourses.modalApproveDesc"),
      confirmText: t("adminCourses.confirmGrantFullApproval"),
      icon: Sparkles,
      action: async () => {
        const res = await onConfirmApprove(course.id);
        if (res) onClose();
        return res;
      },
    },
  };

  const config = configs[type];
  if (!config) return null;
  const Icon = config.icon;

  return createPortal(
    <div className="fixed inset-0 z-[99999] overflow-y-auto flex items-center justify-center p-4 font-manrope">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity" onClick={onClose} />

      <div className="relative bg-white dark:bg-[#1A2217] rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#EBE8DC] dark:border-[#2C3826] space-y-4 z-10">
        <div className="flex items-start gap-3.5">
          <div className="p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#131911] text-[#7A8272] dark:text-[#9DA694] border border-[#E0DED4] dark:border-[#2D3A27] shrink-0">
            <Icon className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-base text-[#1E281C] dark:text-[#ECE9DD]">{config.title}</h3>
            <p className="text-xs text-[#7B8573] dark:text-[#9DA694] mt-1 leading-relaxed">
              {config.description}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            disabled={isLoading}
            onClick={onClose}
            className="px-4 py-2 bg-[#F8F7F0] dark:bg-[#131911] border border-[#E0DED4] dark:border-[#2D3A27] text-[#1E281C] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            {t("adminCommon.cancel")}
          </button>
          <button
            type="button"
            disabled={isLoading}
            onClick={config.action}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center min-w-[90px] gap-1.5 ${primaryBtnClass}`}
          >
            {isLoading ? <Spinner className="w-4 h-4 text-current" /> : config.confirmText}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
