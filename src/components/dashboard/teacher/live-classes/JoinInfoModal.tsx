"use client";

import React from "react";
import { X } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { useI18n } from "@/i18n";
import { TeacherJoinToken } from "@/types/teacher";

interface JoinInfoModalProps {
  joinInfo: TeacherJoinToken;
  onClose: () => void;
  onOpenRoom: () => void;
  onLaunchInApp?: () => void;
}

export function JoinInfoModal({ joinInfo, onClose, onOpenRoom, onLaunchInApp }: JoinInfoModalProps) {
  const { t } = useI18n();

  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (joinInfo.token) {
      navigator.clipboard.writeText(joinInfo.token);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <ModalPortal onClose={onClose}>
      <div
        className="bg-white dark:bg-[#182015] rounded-2xl shadow-xl w-full max-w-md p-6 border border-[#E8E6DC] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-[#66705B] dark:text-[#8E9B82] uppercase block">
              {t("liveClasses.liveSessionEyebrow")}
            </span>
            <h2 className="text-lg font-bold font-bricolage text-[#292907] dark:text-[#F8F7F0]">
              {joinInfo.is_teacher ? t("liveClasses.joinAsTeacher") : t("liveClasses.joinSession")}
            </h2>
          </div>
          <button
            type="button"
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-[#77796E] dark:text-[#A1A397] mb-3">
          {t("liveClasses.room")}{" "}
          <code className="bg-[#FAF9F3] dark:bg-[#1E261B] border border-[#E8E6DC] dark:border-[#2A3624] px-1.5 py-0.5 rounded text-[#292907] dark:text-[#F8F7F0] font-mono">
            {joinInfo.room_name}
          </code>
        </p>
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1">
            <label className="block text-[10px] font-bold text-[#66705B] dark:text-[#8E9B82] uppercase">
              {t("liveClasses.accessToken")}
            </label>
            <button
              type="button"
              onClick={handleCopy}
              className="text-[10px] font-bold text-[#30402C] dark:text-[#9FB890] hover:underline cursor-pointer"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <textarea
            readOnly
            rows={3}
            value={joinInfo.token}
            className="w-full p-2 bg-[#FAF9F3] dark:bg-[#1E261B] border border-[#E8E6DC] dark:border-[#2A3624] rounded-lg text-[10px] font-mono text-[#292907] dark:text-[#F8F7F0] resize-none"
          />
        </div>
        <p className="text-[10px] text-[#A1A397] dark:text-[#7A8A70] mb-4">
          {t("liveClasses.joinInfoParagraph")}
        </p>
        <div className="space-y-2">
          {onLaunchInApp && (
            <button
              type="button"
              className="w-full px-4 py-2.5 bg-[#30402C] text-white rounded-xl text-xs font-bold hover:bg-[#42563A] transition-colors cursor-pointer shadow-sm flex items-center justify-center gap-2"
              onClick={onLaunchInApp}
            >
              <span>Launch Live Studio (In-App)</span>
            </button>
          )}
          <button
            type="button"
            className="w-full px-4 py-2.5 bg-[#FAF9F3] dark:bg-[#1E261B] border border-[#E8E6DC] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] rounded-xl text-xs font-bold hover:bg-[#F2F1EA] dark:hover:bg-[#273422] transition-colors cursor-pointer"
            onClick={onOpenRoom}
          >
            {t("liveClasses.openRoomTab")}
          </button>
        </div>
      </div>
    </ModalPortal>
  );
}
