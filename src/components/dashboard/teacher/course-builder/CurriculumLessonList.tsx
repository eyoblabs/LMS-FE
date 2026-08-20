"use client";

import React, { useState } from "react";
import { Video, AudioLines, FileText, ChevronUp, ChevronDown, Trash2, Film, FileUp } from "lucide-react";
import { TeacherLesson } from "@/lib/api/teacherApi";
import { VideoPlayer } from "@/components/ui/video-player";

interface CurriculumLessonListProps {
  lessons: TeacherLesson[];
  courseId?: string;
  onDeleteLesson: (lessonId: string) => void;
  onReorder: (dragIdx: number, hoverIdx: number) => void;
  onUploadFile: (lessonId: string, file: File, type: "video" | "audio" | "pdf") => void;
}

export function CurriculumLessonList({
  lessons,
  courseId,
  onDeleteLesson,
  onReorder,
  onUploadFile,
}: CurriculumLessonListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getIcon = (idx: number) => {
    if (idx % 3 === 0) return <Video className="w-4 h-4 text-[#57743F]" />;
    if (idx % 3 === 1) return <AudioLines className="w-4 h-4 text-[#57743F]" />;
    return <FileText className="w-4 h-4 text-[#57743F]" />;
  };

  return (
    <div className="space-y-3">
      {lessons.length === 0 && (
        <div className="py-12 text-center text-xs text-[#77796E] bg-white border border-dashed border-[#D8D8CC] rounded-2xl">
          No lessons added yet. Click "+ Add Lesson" to start building your curriculum.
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
                    {lesson.durationSeconds ? Math.round(lesson.durationSeconds / 60) : 15} mins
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
                  {isExpanded ? "Collapse" : "Edit media"}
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
                {lesson.videoUrl && (
                  <div className="rounded-xl overflow-hidden max-w-md border border-[#E8E6DC]">
                    <VideoPlayer src={lesson.videoUrl} />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label className="border border-dashed border-[#C9D1B9] rounded-xl p-3 bg-white hover:bg-[#F4F6ED] transition-colors cursor-pointer flex flex-col items-center justify-center text-center">
                    <Film className="w-5 h-5 text-[#567440] mb-1" />
                    <span className="font-bold text-[#30402C] text-[11px]">Upload Video</span>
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

                  <label className="border border-dashed border-[#C9D1B9] rounded-xl p-3 bg-white hover:bg-[#F4F6ED] transition-colors cursor-pointer flex flex-col items-center justify-center text-center">
                    <AudioLines className="w-5 h-5 text-[#567440] mb-1" />
                    <span className="font-bold text-[#30402C] text-[11px]">Upload Audio</span>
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

                  <label className="border border-dashed border-[#C9D1B9] rounded-xl p-3 bg-white hover:bg-[#F4F6ED] transition-colors cursor-pointer flex flex-col items-center justify-center text-center">
                    <FileUp className="w-5 h-5 text-[#567440] mb-1" />
                    <span className="font-bold text-[#30402C] text-[11px]">Upload PDF</span>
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
            )}
          </div>
        );
      })}
    </div>
  );
}
