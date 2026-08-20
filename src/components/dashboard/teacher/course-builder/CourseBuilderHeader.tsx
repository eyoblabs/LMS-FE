"use client";

import React from "react";
import { Loader2 } from "lucide-react";

interface CourseBuilderHeaderProps {
  courseTitle: string;
  categoryName?: string;
  programType?: string;
  saving: boolean;
  onClose: () => void;
  onPreview?: () => void;
  onSave: () => void;
  onSubmitForReview: () => void;
}

export function CourseBuilderHeader({
  courseTitle,
  categoryName = "ቅኔ ቤት",
  programType = "Long-Term Program",
  saving,
  onClose,
  onPreview,
  onSave,
  onSubmitForReview,
}: CourseBuilderHeaderProps) {
  const displayTitle = courseTitle || "ቅኔ ቤት — Foundations of Qene Composition";

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pb-2 border-b border-[#E8E6DC]/40">
      <div>
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-[#77796E] font-medium mb-1">
          <button
            type="button"
            onClick={onClose}
            className="hover:text-[#292907] transition-colors cursor-pointer"
          >
            My Courses
          </button>
          <span>/</span>
          <span className="text-[#292907] font-semibold truncate max-w-xs">{displayTitle}</span>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
          {displayTitle}
        </h1>

        {/* Subtitle */}
        <p className="text-xs text-[#77796E] font-medium mt-1">
          {programType} · {categoryName} · Last saved 4 minutes ago
        </p>
      </div>

      {/* Header Action Buttons */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onPreview}
          className="px-4 py-2.5 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-xl hover:bg-gray-50 transition-colors cursor-pointer shadow-2xs"
        >
          Preview
        </button>

        <button
          type="button"
          disabled={saving}
          onClick={onSave}
          className="px-4 py-2.5 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-xl hover:bg-gray-50 transition-colors cursor-pointer shadow-2xs disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Save Draft"}
        </button>

        <button
          type="button"
          onClick={onSubmitForReview}
          className="px-5 py-2.5 bg-[#233520] text-white font-bold text-xs rounded-xl hover:bg-[#30472C] transition-colors cursor-pointer shadow-xs"
        >
          Submit for Review
        </button>
      </div>
    </div>
  );
}
