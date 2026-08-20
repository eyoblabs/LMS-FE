"use client";

import React from "react";
import { X } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { TeacherJoinToken } from "@/lib/api/teacherApi";

interface JoinInfoModalProps {
  joinInfo: TeacherJoinToken;
  onClose: () => void;
  onOpenRoom: () => void;
}

export function JoinInfoModal({ joinInfo, onClose, onOpenRoom }: JoinInfoModalProps) {
  return (
    <ModalPortal onClose={onClose}>
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 border border-[#E8E6DC]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
              LIVE SESSION
            </span>
            <h2 className="text-lg font-bold font-bricolage text-[#292907]">
              {joinInfo.is_teacher ? "Join as teacher" : "Join session"}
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
          Room: <code className="bg-[#FAF9F3] px-1.5 py-0.5 rounded text-[#292907] font-mono">{joinInfo.room_name}</code>
        </p>
        <div className="mb-4">
          <label className="block text-[10px] font-bold text-[#66705B] uppercase mb-1">
            Access token
          </label>
          <textarea
            readOnly
            rows={3}
            value={joinInfo.token}
            className="w-full p-2 bg-[#FAF9F3] border border-[#E8E6DC] rounded-lg text-[10px] font-mono text-[#292907] resize-none"
          />
        </div>
        <p className="text-[10px] text-[#A1A397] mb-4">
          A new tab will open with your LiveKit access token. If a meeting app is hosted at the server address, the room will load there automatically.
        </p>
        <button
          type="button"
          className="w-full px-4 py-2.5 bg-[#30402C] text-white rounded-xl text-xs font-bold hover:bg-[#42563A] transition-colors cursor-pointer"
          onClick={onOpenRoom}
        >
          Open room in new tab →
        </button>
      </div>
    </ModalPortal>
  );
}
