"use client";

import React from "react";
import { FileText, Download, Music, Video } from "lucide-react";
import { formatStudentNumber, useI18n, type TranslationKey } from "@/i18n";
import type { BackendCourseLesson } from "@/types/student/courseDetail";

interface ResourcesPanelProps {
  lessons: BackendCourseLesson[];
}

export function ResourcesPanel({ lessons }: ResourcesPanelProps) {
  const { t, language } = useI18n();
  const resources = React.useMemo(() => buildResources(lessons, t), [lessons, t]);

  if (resources.length === 0) {
    return (
      <div className="p-10 text-center space-y-2">
        <FileText className="w-8 h-8 text-[#9EA695] mx-auto" />
        <h3 className="text-sm font-semibold text-[#1B2117] dark:text-[#EAEFE6]">
          {t("studentCourseDetail.resourcesEmptyTitle")}
        </h3>
        <p className="text-xs text-[#7A8172] dark:text-[#8D9685]">
          {t("studentCourseDetail.resourcesEmptyBody")}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-2xl overflow-hidden shadow-2xs">
      <div className="p-5 border-b border-[#E8E6DC] dark:border-[#2D3528]">
        <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#EAEFE6]">
          {t("studentCourseDetail.resourcesTitle")}
        </h3>
        <p className="text-[10px] text-[#7A8172] dark:text-[#8D9685] mt-0.5">
          {t(
            resources.length === 1
              ? "studentCourseDetail.resourceCountSingular"
              : "studentCourseDetail.resourceCountPlural",
            { n: formatStudentNumber(resources.length, language) },
          )}
        </p>
      </div>

      <div className="divide-y divide-[#E8E6DC] dark:divide-[#2D3528]">
        {resources.map((resource) => (
          <a
            key={resource.id}
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-4 sm:px-5 hover:bg-[#F9FBF6] dark:hover:bg-[#1F271B] transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 shrink-0 rounded-lg bg-[#EEF2E8] dark:bg-[#232B1E] flex items-center justify-center">
                {resource.kind === "video" ? (
                  <Video className="w-4 h-4 text-[#30402C] dark:text-[#A4C294]" />
                ) : resource.kind === "audio" ? (
                  <Music className="w-4 h-4 text-[#30402C] dark:text-[#A4C294]" />
                ) : (
                  <FileText className="w-4 h-4 text-[#30402C] dark:text-[#A4C294]" />
                )}
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-medium text-[#1E231B] dark:text-[#ECEFE6] truncate group-hover:text-[#263622] dark:group-hover:text-[#CBE3B7] transition-colors">
                  {resource.title}
                </h4>
                <span className="text-[10px] text-[#7A8272] dark:text-[#8D9685] uppercase font-medium">
                  {t(RESOURCE_KIND_KEYS[resource.kind])}
                </span>
              </div>
            </div>

            <Download className="w-4 h-4 text-[#9EA695] group-hover:text-[#263622] dark:group-hover:text-[#E8ECE2] transition-colors shrink-0" />
          </a>
        ))}
      </div>
    </div>
  );
}

interface ResourceItem {
  id: string;
  title: string;
  kind: "pdf" | "video" | "audio";
  url: string;
}

const RESOURCE_KIND_KEYS: Record<ResourceItem["kind"], TranslationKey> = {
  pdf: "studentCourseDetail.resourceKindPdf",
  audio: "studentCourseDetail.resourceKindAudio",
  video: "studentCourseDetail.resourceKindVideo",
};

const RESOURCE_TITLE_KEYS: Record<ResourceItem["kind"], TranslationKey> = {
  pdf: "studentCourseDetail.resourceTitlePdf",
  audio: "studentCourseDetail.resourceTitleAudio",
  video: "studentCourseDetail.resourceTitleVideo",
};

type TFn = (key: TranslationKey, vars?: Record<string, string | number>) => string;

function buildResources(lessons: BackendCourseLesson[], t: TFn): ResourceItem[] {
  const resources: ResourceItem[] = [];
  if (!lessons) return resources;

  const push = (
    lesson: BackendCourseLesson,
    kind: ResourceItem["kind"],
    url: string,
  ): void => {
    resources.push({
      id: `${lesson.id}-${kind}`,
      title: t(RESOURCE_TITLE_KEYS[kind], { title: lesson.title }),
      kind,
      url,
    });
  };

  for (const lesson of lessons) {
    if (lesson.pdfUrl) push(lesson, "pdf", lesson.pdfUrl);
    if (lesson.audioUrl) push(lesson, "audio", lesson.audioUrl);
    if (lesson.videoUrl) push(lesson, "video", lesson.videoUrl);
  }

  return resources;
}
