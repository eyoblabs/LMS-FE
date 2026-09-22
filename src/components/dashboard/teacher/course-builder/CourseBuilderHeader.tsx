"use client";

import { Loader2 } from "lucide-react";
import { useI18n } from "@/i18n";

interface CourseBuilderHeaderProps {
  courseTitle: string;
  categoryName?: string;
  programType?: string;
  saving: boolean;
  submitting?: boolean;
  onClose: () => void;
  onPreview?: () => void;
  onSave: () => void;
  onSubmitForReview: () => void;
}

export const CourseBuilderHeader = ({
  courseTitle,
  categoryName = "\u1295\u1273\u1215\u122B",
  programType = "Long-Term Program",
  saving,
  submitting = false,
  onClose,
  onPreview,
  onSave,
  onSubmitForReview,
}: CourseBuilderHeaderProps) => {
  const { t } = useI18n();
  const displayTitle = courseTitle || t("courseBuilder.fallbackTitle");

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pb-2 border-b border-[#E8E6DC]/40 dark:border-[#384232]/40">
      <div>
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-[#77796E] dark:text-[#A1A397] font-medium mb-1">
          <button
            type="button"
            onClick={onClose}
            className="hover:text-[#292907] dark:hover:text-[#F8F7F0] transition-colors cursor-pointer text-xs font-semibold text-[#292907] dark:text-[#F8F7F0]"
          >
            {t("courseBuilder.myCourses")}
          </button>
          <span>/</span>
          <span className="text-[#77796E] dark:text-[#A1A397] font-normal truncate max-w-xs">{displayTitle}</span>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] dark:text-[#F8F7F0] tracking-tight">
          {displayTitle}
        </h1>

        {/* Subtitle */}
        <p className="text-xs text-[#77796E] dark:text-[#A1A397] font-medium mt-1.5">
          {programType} · {categoryName} · Last saved 4 minutes ago
        </p>
      </div>

      {/* Header Action Buttons */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onPreview}
          className="px-4 py-2 bg-white dark:bg-[#2A3626] border border-[#D8D8CC] dark:border-[#40523A] text-[#38452E] dark:text-[#EAEFE6] font-semibold text-xs rounded-xl hover:bg-gray-50 dark:hover:bg-[#344230] transition-colors cursor-pointer shadow-2xs"
        >
          {t("courseBuilder.preview")}
        </button>

        <button
          type="button"
          disabled={saving}
          onClick={onSave}
          className="px-4 py-2 bg-white dark:bg-[#2A3626] border border-[#D8D8CC] dark:border-[#40523A] text-[#38452E] dark:text-[#EAEFE6] font-semibold text-xs rounded-xl hover:bg-gray-50 dark:hover:bg-[#344230] transition-colors cursor-pointer shadow-2xs disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : t("courseBuilder.saveDraft")}
        </button>

        <button
          type="button"
          disabled={submitting || saving}
          onClick={onSubmitForReview}
          className="px-5 py-2 bg-[#233520] hover:bg-[#30472C] text-white font-semibold text-xs rounded-xl transition-colors disabled:opacity-50 cursor-pointer shadow-xs flex items-center gap-1.5"
        >
          {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
          {submitting ? t("courseBuilder.submittingForReview") : t("courseBuilder.submitForReview")}
        </button>
      </div>
    </div>
  );
};
