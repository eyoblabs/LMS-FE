"use client";

import React, { useState } from "react";
import { X, Loader2 } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { teacherLessonTypes } from "@/data/data";
import { useI18n } from "@/i18n";

interface LessonAddModalProps {
  onClose: () => void;
  onSubmit: (title: string, type: string, duration: string) => Promise<void>;
}

export const LessonAddModal = ({ onClose, onSubmit }: LessonAddModalProps) => {
  const { t } = useI18n();
  const [title, setTitle] = useState("");
  const [type, setType] = useState("Video lesson");
  const [duration, setDuration] = useState("");
  const [saving, setSaving] = useState(false);

  const handleAdd = async () => {
    if (!title.trim()) return;
    setSaving(true);
    await onSubmit(title.trim(), type, duration);
    setSaving(false);
  };

  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-scaleUp">
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
              {t("courseBuilder.lessonNew")}
            </span>
            <h2 className="text-lg font-bold font-bricolage text-[#292907]">{t("courseBuilder.lessonAddTitle")}</h2>
          </div>
          <button
            type="button"
            className="text-gray-400 hover:text-gray-600 cursor-pointer"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("courseBuilder.lessonTitleLabel")}</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Introduction to Qene Metres"
              className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-[#FCFCFA] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("courseBuilder.lessonTypeLabel")}</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-[#FCFCFA] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
            >
              {teacherLessonTypes.map((t) => (
                <option key={t.name} value={t.name}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">
              {t("courseBuilder.lessonDurationLabel")}
            </label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="15"
              className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-[#FCFCFA] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              className="px-4 py-2 border border-[#D8D8CC] rounded-xl text-xs font-bold text-[#38452E] hover:bg-gray-50 transition-colors cursor-pointer"
              onClick={onClose}
            >
              {t("teacherModals.cancel")}
            </button>
            <button
              type="button"
              className="px-5 py-2 bg-[#30402C] text-white rounded-xl text-xs font-bold hover:bg-[#42563A] transition-colors disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
              disabled={saving || !title.trim()}
              onClick={handleAdd}
            >
              {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {t("courseBuilder.addLesson")}
            </button>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}
