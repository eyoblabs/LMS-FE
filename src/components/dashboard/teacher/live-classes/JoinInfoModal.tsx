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
}

export function JoinInfoModal({ joinInfo, onClose, onOpenRoom }: JoinInfoModalProps) {
  const { t } = useI18n();

  return (
    <ModalPortal onClose={onClose}>
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 border border-[#E8E6DC]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
              {t("liveClasses.liveSessionEyebrow")}
            </span>
            <h2 className="text-lg font-bold font-bricolage text-[#292907]">
              {joinInfo.is_teacher ? t("liveClasses.joinAsTeacher") : t("liveClasses.joinSession")}
            </h2>
          </div>
          <button
            type="button"
            className="text-gray-400 hover:text-gray-600"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-[#77796E] mb-3">
          {t("liveClasses.room")}{" "}
            <code className="bg-[#FAF9F3] px-1.5 py-0.5 rounded text-[#292907] font-mono">{joinInfo.room_name}</code>
        </p>
        <div className="mb-4">
          <label className="block text-[10px] font-bold text-[#66705B] uppercase mb-1">
            {t("liveClasses.accessToken")}
          </label>
          <textarea
            readOnly
            rows={3}
            value={joinInfo.token}
            className="w-full p-2 bg-[#FAF9F3] border border-[#E8E6DC] rounded-lg text-[10px] font-mono text-[#292907] resize-none"
          />
        </div>
        <p className="text-[10px] text-[#A1A397] mb-4">
          {t("liveClasses.joinInfoParagraph")}
        </p>
        <button
          type="button"
          className="w-full px-4 py-2.5 bg-[#30402C] text-white rounded-xl text-xs font-bold hover:bg-[#42563A] transition-colors cursor-pointer"
          onClick={onOpenRoom}
        >
          {t("liveClasses.openRoomTab")}
        </button>
      </div>
    </ModalPortal>
  );
}
