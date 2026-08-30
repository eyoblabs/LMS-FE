"use client";

import React, { useState } from "react";
import { Video, AudioLines, FileText, ChevronUp, ChevronDown, Trash2, Film, FileUp } from "lucide-react";
import { TeacherLesson } from "@/types/teacher";
import { VideoPlayer } from "@/components/ui/video-player";
import { useI18n } from "@/i18n";
import { LessonAiGenerator } from "./LessonAiGenerator";

interface CurriculumLessonListProps {
  lessons: TeacherLesson[];
  courseId?: string;
  onDeleteLesson: (lessonId: string) => void;
  onReorder: (dragIdx: number, hoverIdx: number) => void;
  onUploadFile: (lessonId: string, file: File, type: "video" | "audio" | "pdf") => void;
}

export function CurriculumLessonList({
  lessons,
  onDeleteLesson,
  onReorder,
  onUploadFile,
}: CurriculumLessonListProps) {
  const { t } = useI18n();
  const [expandedId, setExpandedId] = useState<string | null>(lessons[0]?.id ?? null);

  const getIcon = (idx: number) => {
    if (idx % 3 === 0) return <Video className="w-4 h-4 text-[#57743F]" />;
    if (idx % 3 === 1) return <AudioLines className="w-4 h-4 text-[#57743F]" />;
    return <FileText className="w-4 h-4 text-[#57743F]" />;
  };

  return (
    <div className="space-y-3">
      {lessons.length === 0 && (
        <div className="py-12 text-center text-xs text-[#77796E] bg-white border border-dashed border-[#D8D8CC] rounded-2xl">
          {t("courseBuilder.curriculumNoLessons")}
        </div>
      )}

      {lessons.map((lesson, idx) => {
        const isExpanded = expandedId === lesson.id;
        return (
          <div
            key={lesson.id}
            className="bg-white border border-[#E8E6DC] rounded-2xl overflow-hidden shadow-xs transition-all"
          >
            <div className="p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-[#F4F6ED] border border-[#C9D1B9] flex items-center justify-center shrink-0">
                  {getIcon(idx)}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-bold font-bricolage text-[#292907] truncate">
                    {idx + 1}. {lesson.title}
                  </h4>
                  <span className="text-[10px] text-[#77796E]">
                    {lesson.durationSeconds ? Math.round(lesson.durationSeconds / 60) : 15}{t("courseBuilder.curriculumMins")}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {idx > 0 && (
                  <button
                    type="button"
                    onClick={() => onReorder(idx, idx - 1)}
                    className="p-1 hover:bg-[#F4F6ED] rounded text-gray-500 cursor-pointer"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>
                )}
                {idx < lessons.length - 1 && (
                  <button
                    type="button"
                    onClick={() => onReorder(idx, idx + 1)}
                    className="p-1 hover:bg-[#F4F6ED] rounded text-gray-500 cursor-pointer"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : lesson.id)}
                  className="px-3 py-1 bg-[#F4F6ED] text-[#30402C] text-xs font-bold rounded-lg hover:bg-[#E4ECD8] transition-colors cursor-pointer"
                >
                  {isExpanded ? t("courseBuilder.curriculumCollapse") : t("courseBuilder.curriculumManageContent")}
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteLesson(lesson.id)}
                  className="p-1 hover:text-red-600 text-gray-400 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Expanded Media Uploader */}
            {isExpanded && (
              <div className="p-4 bg-[#FAFAF6] border-t border-[#EFEEE7] space-y-4 text-xs">
                {(lesson.hlsMasterUrl || lesson.videoUrl) && (() => {
                  const rawSrc = lesson.hlsMasterUrl || lesson.videoUrl || "";
                  const videoSrc = rawSrc.startsWith("/") ? `${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"}${rawSrc}` : rawSrc;
                  return (
                    <div>
                      <span className="text-[10px] font-bold text-[#77796E] uppercase tracking-wider">{t("courseBuilder.curriculumCurrentVideo")}</span>
                      <div className="mt-1.5 rounded-xl overflow-hidden max-w-md border border-[#E8E6DC]">
                        <VideoPlayer src={videoSrc} fallbackSrc={lesson.videoUrl} />
                      </div>
                    </div>
                  );
                })()}

                <LessonAiGenerator lessonId={lesson.id} lessonTitle={lesson.title} />

                <div>
                  <span className="text-[10px] font-bold text-[#77796E] uppercase tracking-wider">
                    {(lesson.hlsMasterUrl || lesson.videoUrl) ? t("courseBuilder.curriculumReplace") : t("courseBuilder.curriculumAdd")} {t("courseBuilder.curriculumContent")}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-1.5">
                    <label className="border border-dashed border-[#C9D1B9] rounded-xl p-4 bg-white hover:bg-[#F4F6ED] transition-colors cursor-pointer flex flex-col items-center justify-center text-center gap-1.5">
                      <Film className="w-6 h-6 text-[#567440]" />
                      <span className="font-bold text-[#30402C] text-[11px]">{t("courseBuilder.curriculumUploadVideo")}</span>
                      <span className="text-[10px] text-[#77796E]">{t("courseBuilder.curriculumVideoHint")}</span>
                      <input
                        type="file"
                        accept="video/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) onUploadFile(lesson.id, file, "video");
                        }}
                      />
                    </label>

                    <label className="border border-dashed border-[#C9D1B9] rounded-xl p-4 bg-white hover:bg-[#F4F6ED] transition-colors cursor-pointer flex flex-col items-center justify-center text-center gap-1.5">
                      <AudioLines className="w-6 h-6 text-[#567440]" />
                      <span className="font-bold text-[#30402C] text-[11px]">{t("courseBuilder.curriculumUploadAudio")}</span>
                      <span className="text-[10px] text-[#77796E]">{t("courseBuilder.curriculumAudioHint")}</span>
                      <input
                        type="file"
                        accept="audio/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) onUploadFile(lesson.id, file, "audio");
                        }}
                      />
                    </label>

                    <label className="border border-dashed border-[#C9D1B9] rounded-xl p-4 bg-white hover:bg-[#F4F6ED] transition-colors cursor-pointer flex flex-col items-center justify-center text-center gap-1.5">
                      <FileUp className="w-6 h-6 text-[#567440]" />
                      <span className="font-bold text-[#30402C] text-[11px]">{t("courseBuilder.curriculumUploadPdf")}</span>
                      <span className="text-[10px] text-[#77796E]">{t("courseBuilder.curriculumPdfHint")}</span>
                      <input
                        type="file"
                        accept="application/pdf"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) onUploadFile(lesson.id, file, "pdf");
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
