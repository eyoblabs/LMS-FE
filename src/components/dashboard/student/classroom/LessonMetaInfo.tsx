"use client";

import React, { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { useI18n } from "@/i18n";
import axiosInstance from "@/lib/axios";

interface LessonMetaInfoProps {
  moduleTitle: string;
  lessonTitle: string;
  description: string;
  courseId?: string;
  lessonId?: string;
  initialCompleted?: boolean;
}

export function LessonMetaInfo({
  moduleTitle,
  lessonTitle,
  description,
  courseId,
  lessonId,
  initialCompleted = false,
}: LessonMetaInfoProps) {
  const [completedOverride, setCompletedOverride] = useState<boolean | null>(null);
  const [prevLessonId, setPrevLessonId] = useState(lessonId);
  const [isSaved, setIsSaved] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const { t } = useI18n();

  if (lessonId !== prevLessonId) {
    setPrevLessonId(lessonId);
    setCompletedOverride(null);
  }

  const isCompleted = completedOverride ?? initialCompleted;

  const handleToggleComplete = async () => {
    if (!courseId || !lessonId || isUpdating) return;
    setIsUpdating(true);
    const targetState = !isCompleted;
    try {
      if (targetState) {
        await axiosInstance.post(
          `/api/student/courses/${courseId}/lessons/${lessonId}/complete`
        );
      } else {
        await axiosInstance.delete(
          `/api/student/courses/${courseId}/lessons/${lessonId}/complete`
        );
      }
      setCompletedOverride(targetState);
    } catch (err) {
      console.error("Failed to update lesson completion on backend:", err);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
      <div className="space-y-1 max-w-2xl">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#858C7E] dark:text-[#9BA294]">
          {moduleTitle}
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A2016] dark:text-[#ECF0E7]">
          {lessonTitle}
        </h1>
        <p className="text-xs text-[#707669] dark:text-[#A4AB9D] leading-relaxed">
          {description}
        </p>
      </div>

      <div className="flex items-center gap-3 shrink-0 sm:self-center">
        <button
          type="button"
          onClick={() => setIsSaved(!isSaved)}
          className={`px-4 py-2 rounded-xl border border-[#E5E3D8] dark:border-[#2F3628] text-xs font-semibold transition-colors cursor-pointer ${
            isSaved
              ? "bg-[#D9A441] text-[#1D2518]"
              : "bg-white dark:bg-[#1E241B] text-[#1F251A] dark:text-[#ECF0E7] hover:bg-[#F4F2E9]"
          }`}
        >
          {isSaved ? t("studentCommon.saved") : t("studentCommon.save")}
        </button>

        <button
          type="button"
          disabled={isUpdating}
          onClick={handleToggleComplete}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs disabled:opacity-50 ${
            isCompleted
              ? "bg-[#38562E] text-white"
              : "bg-[#283922] text-white hover:bg-[#344A2C]"
          }`}
        >
          {isUpdating ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            isCompleted && <Check className="w-3.5 h-3.5" />
          )}
          <span>
            {isCompleted ? t("studentClassroom.completed") : t("studentClassroom.markComplete")}
          </span>
        </button>
      </div>
    </div>
  );
}
