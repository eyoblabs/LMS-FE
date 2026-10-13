"use client";

import React, { useState } from "react";
import { Plus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import axiosInstance from "@/lib/axios";
import { useI18n } from "@/i18n";

interface AssistedCurriculumBuilderProps {
  courseId: string;
  onLessonAdded?: () => void;
}

export function AssistedCurriculumBuilder({ courseId, onLessonAdded }: AssistedCurriculumBuilderProps) {
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    try {
      await axiosInstance.post(`/api/gemgami/courses/${courseId}/lessons`, {
        title: title.trim(),
        order: 1,
      });
      toast.success(t("gemgamiPublishing.reorderSuccess"));
      setTitle("");
      setIsOpen(false);
      onLessonAdded?.();
    } catch {
      toast.error(t("gemgamiTeachers.actionFailed"));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full py-2.5 px-3 rounded-xl border border-dashed border-[#30402C]/40 text-[#30402C] dark:text-[#D9A441] hover:bg-[#FAF9F5] dark:hover:bg-[#202B1E] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
      >
        <Plus className="w-3.5 h-3.5" />
        {t("gemgamiPublishing.addLessonBtn")}
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-3.5 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#FAF9F5] dark:bg-[#202B1E] space-y-3">
      <div className="space-y-1">
        <label className="text-[11px] font-bold text-[#292907] dark:text-[#ECE9DD]">
          {t("gemgamiPublishing.curriculumTitle")}
        </label>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={t("gemgamiPublishing.lessonTitlePlaceholder")}
          className="w-full text-xs p-2 rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1A2318] text-[#292907] dark:text-[#ECE9DD] outline-none"
        />
      </div>

      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="px-3 py-1 text-xs rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] text-[#77796E]"
        >
          {t("gemgamiTeachers.cancel")}
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-3 py-1 text-xs font-bold rounded-lg bg-[#30402C] text-white hover:bg-[#40572D] flex items-center gap-1"
        >
          {isSubmitting && <Loader2 className="w-3 h-3 animate-spin" />}
          {t("gemgamiPublishing.saveLesson")}
        </button>
      </div>
    </form>
  );
}
