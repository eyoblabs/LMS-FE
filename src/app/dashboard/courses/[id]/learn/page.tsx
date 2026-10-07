"use client";

import React, { useEffect } from "react";
import { useParams } from "next/navigation";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import { VideoPlayer } from "@/components/ui/video-player";
import { CourseContentSidebar } from "@/components/dashboard/student/classroom/CourseContentSidebar";
import { LessonMetaInfo } from "@/components/dashboard/student/classroom/LessonMetaInfo";
import { LessonObjectivesAndResources } from "@/components/dashboard/student/classroom/LessonObjectivesAndResources";
import { NextActivityBanner } from "@/components/dashboard/student/classroom/NextActivityBanner";
import { LessonResourceItem } from "@/components/dashboard/student/classroom/LessonResources";
import { useI18n, type TranslationKey } from "@/i18n";
import { useStudentCourseViewStore } from "@/stores/student/useStudentCourseViewStore";
import { useAuthStore } from "@/stores/authStore";
import { CourseCurriculumModuleItem } from "@/types/student/courseDetail";
import { CourseLearnSkeleton } from "@/components/dashboard/student/courses/CourseLearnSkeleton";

const STUDENT_ROLES = ["student", "committee", "admission"] as const;
const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";

type TFn = (key: TranslationKey, vars?: Record<string, string | number>) => string;

function resolveUrl(url?: string): string {
  if (!url) return "";
  return url.startsWith("/") ? `${BACKEND_URL}${url}` : url;
}

function buildResources(
  item: CourseCurriculumModuleItem | undefined,
  video: string,
  t: TFn,
): LessonResourceItem[] {
  if (!item) return [];
  const list: LessonResourceItem[] = [];
  if (item.pdfUrl) {
    list.push({ id: `${item.id}-pdf`, title: item.title, kind: "pdf", url: resolveUrl(item.pdfUrl) });
  }
  if (item.audioUrl) {
    list.push({ id: `${item.id}-audio`, title: t("studentClassroom.lessonAudio"), kind: "audio", url: resolveUrl(item.audioUrl) });
  }
  if (video) {
    list.push({ id: `${item.id}-video`, title: t("studentClassroom.lessonVideo"), kind: "video", url: video });
  }
  return list;
}

export default function StudentClassroomPage() {
  const { t } = useI18n();
  const { ready, allowed } = useRoleGuard(STUDENT_ROLES);
  const params = useParams();
  const courseId = (params?.id as string) || "geez-1";
  const { courseDetail, fetchCourseDetail } = useStudentCourseViewStore();
  const user = useAuthStore((s) => s.user);
  const watermark = user?.name ? `${user.name}${user.email ? ` · ${user.email}` : ""}` : "";

  useEffect(() => {
    if (ready && allowed) {
      fetchCourseDetail(courseId);
    }
  }, [ready, allowed, courseId, fetchCourseDetail]);

  if (!ready || !allowed) {
    return <CourseLearnSkeleton />;
  }

  const allItems = courseDetail.modules.flatMap((m) => m.items);
  const currentItem = allItems.find((i) => i.isActive) ?? allItems[0];
  const currentVideo = resolveUrl(currentItem?.hlsMasterUrl || currentItem?.videoUrl);
  const currentFallback = resolveUrl(currentItem?.videoUrl);
  const hasVideo = Boolean(currentVideo);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Main Section: 16:9 Video Canvas + Course Content Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8" id="lesson-player" data-lesson-player>
          {hasVideo ? (
            <VideoPlayer src={currentVideo} fallbackSrc={currentFallback} protect watermark={watermark} />
          ) : (
            <div className="w-full aspect-video rounded-lg bg-[#EFEEE7] flex items-center justify-center text-sm text-[#77796E]">
              {t("studentClassroom.noVideoAvailable")}
            </div>
          )}
        </div>
        <div className="lg:col-span-4">
          <CourseContentSidebar
            courseTitle={courseDetail.title}
            progressPercent={courseDetail.progressPercent}
            modules={courseDetail.modules}
          />
        </div>
      </div>

      {/* Lesson Title & Save / Mark Complete Actions */}
      <LessonMetaInfo
        moduleTitle={`${courseDetail.title.toUpperCase()} · ${courseDetail.currentModuleTitle.toUpperCase()}`}
        lessonTitle={courseDetail.currentLessonTitle}
        description={courseDetail.description}
        courseId={courseId}
        lessonId={currentItem?.id}
        initialCompleted={currentItem?.isCompleted}
      />

      {/* 2-Column Section: Learning Objectives & Resources */}
      <LessonObjectivesAndResources
        objectives={courseDetail.learningObjectives}
        resources={buildResources(currentItem, currentVideo, t)}
      />

      {/* Next Activity Banner */}
      <NextActivityBanner
        title={courseDetail.nextActivity.title}
        questionsCount={courseDetail.nextActivity.questionsCount}
        passingScore={courseDetail.nextActivity.passingScore}
        attempts={courseDetail.nextActivity.attempts}
      />
    </div>
  );
}
