"use client";

import React, { useState, useEffect } from "react";
import { Plus, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useTeacherCoursesStore, useTeacherUIStore } from "@/stores/teacher";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useI18n } from "@/i18n";
import { stageFromCourseStatus } from "./courses/courseLifecycle";
import { CourseBuilderHeader } from "./course-builder/CourseBuilderHeader";
import { CourseBuilderWorkflowStepper } from "./course-builder/CourseBuilderWorkflowStepper";
import { CourseBuilderHorizontalTabs, BuilderTabKey } from "./course-builder/CourseBuilderHorizontalTabs";
import { BasicInfoTabContent } from "./course-builder/BasicInfoTabContent";
import { CurriculumLessonList } from "./course-builder/CurriculumLessonList";
import { LessonAddModal } from "./course-builder/LessonAddModal";

interface TeacherCourseBuilderProps {
  courseId?: string;
  onClose: () => void;
  onNotFound?: () => void;
}

export function TeacherCourseBuilder({
  courseId,
  onClose,
  onNotFound,
}: TeacherCourseBuilderProps) {
  const { t } = useI18n();
  const isSimpleMode = useTeacherUIStore((s) => s.isSimpleMode);
  const [activeTab, setActiveTab] = useState<BuilderTabKey>("Basic Information");
  const [lessonDrawer, setLessonDrawer] = useState(false);
  const [saving, setSaving] = useState(false);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [courseError, setCourseError] = useState<string | null>(null);
  const [lessonToDelete, setLessonToDelete] = useState<string | null>(null);
  const [isDeletePending, setIsDeletePending] = useState(false);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);

  const {
    courseDetail,
    lessons,
    isDetailLoading,
    fetchCourseDetail,
    createCourse,
    updateCourse,
    createLesson,
    deleteLesson,
    reorderLessons,
    uploadLessonContent,
    submitCourseForReview,
    resetDetail,
  } = useTeacherCoursesStore();

  const [form, setForm] = useState({
    title: "",
    titleAmharic: "",
    description: "",
    prerequisites: "",
    targetAudience: "",
    seoTitle: "",
    seoKeywords: "",
  });
  const [syncedCourseId, setSyncedCourseId] = useState<string | null>(null);
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    let isSubscribed = true;
    if (courseId) {
      fetchCourseDetail(courseId).then((detail) => {
        if (isSubscribed && !detail && onNotFound) {
          onNotFound();
        }
      });
    }
    return () => {
      isSubscribed = false;
      resetDetail();
    };
  }, [courseId, fetchCourseDetail, resetDetail, onNotFound]);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);

  if (courseDetail && courseDetail.id !== syncedCourseId) {
    setSyncedCourseId(courseDetail.id);
    setForm({
      title: courseDetail.title || "",
      titleAmharic: courseDetail.titleAmharic || "",
      description: "",
      prerequisites: "",
      targetAudience: "",
      seoTitle: "",
      seoKeywords: "",
    });
    setThumbnailUrl(courseDetail.thumbnail ?? null);
  }

  const handleCloseAttempt = () => {
    if (isDirty) {
      if (typeof window !== "undefined" && window.confirm("You have unsaved changes. Are you sure you want to leave?")) {
        setIsDirty(false);
        onClose();
      }
    } else {
      onClose();
    }
  };

  const handleSaveCourse = async () => {
    if (!form.title.trim()) {
      setCourseError(t("courseBuilder.saveCourseToast"));
      return;
    }
    setSaving(true);
    setCourseError(null);
    try {
      if (courseId) {
        await updateCourse(courseId, {
          title: form.title,
          title_amharic: form.titleAmharic,
        });
      } else {
        await createCourse({
          title: form.title,
          title_amharic: form.titleAmharic,
        });
      }
      setIsDirty(false);
    } catch {
      setCourseError(t("courseBuilder.saveFailedToast"));
    } finally {
      setSaving(false);
    }
  };

  const handleAddLessonSubmit = async (title: string, _type: string, duration: string) => {
    if (!courseId) {
      toast.error(t("courseBuilder.saveFirstToast"));
      return;
    }
    await createLesson(courseId, {
      title,
      order: lessons.length + 1,
      duration_seconds: (Number(duration) || 15) * 60,
    });
    setLessonDrawer(false);
  };

  const handleReorderLessons = async (dragIdx: number, hoverIdx: number) => {
    if (!courseId) return;
    const reordered = [...lessons];
    const [moved] = reordered.splice(dragIdx, 1);
    reordered.splice(hoverIdx, 0, moved);
    await reorderLessons(courseId, reordered.map((l) => l.id));
  };

  const handleDeleteLesson = (lessonId: string) => {
    if (!courseId) return;
    setLessonToDelete(lessonId);
  };

  const confirmDeleteLesson = async () => {
    if (!courseId || !lessonToDelete) return;
    setIsDeletePending(true);
    await deleteLesson(courseId, lessonToDelete);
    setIsDeletePending(false);
    setLessonToDelete(null);
  };

  const handleUploadFile = async (lessonId: string, file: File) => {
    if (!courseId) return;
    await uploadLessonContent(courseId, lessonId, file);
    fetchCourseDetail(courseId);
  };

  const handleSubmitForReview = async () => {
    if (!courseId) {
      toast.error(t("courseBuilder.submittingRequiresSave"));
      return;
    }
    setSubmittingReview(true);
    setCourseError(null);
    const ok = await submitCourseForReview(courseId);
    setSubmittingReview(false);
    if (ok) {
      useTeacherCoursesStore.getState().fetchCourses();
      setReviewSubmitted(true);
    }
  };

  const updateField = (key: keyof typeof form, val: string) => {
    setIsDirty(true);
    setForm((prev) => ({ ...prev, [key]: val }));
  };

  if (courseId && isDetailLoading) {
    return (
      <div className="content p-6 space-y-6 animate-pulse">
        <div className="h-16 w-full bg-[#E8E6DC]/40 rounded-2xl" />
        <div className="h-20 w-full bg-[#E8E6DC]/30 rounded-2xl" />
        <div className="h-96 w-full bg-[#E8E6DC]/20 rounded-3xl" />
      </div>
    );
  }

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {reviewSubmitted ? (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-[#E0ECD7] text-[#477337] flex items-center justify-center mb-5">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold font-bricolage text-[#292907] dark:text-[#F8F7F0] mb-2">
            {t("courseBuilder.submitSuccessTitle")}
          </h2>
          <p className="text-xs text-[#77796E] dark:text-[#9CA3AF] font-medium leading-relaxed max-w-md mb-6">
            {t("courseBuilder.submitSuccessDesc")}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-[#233520] text-white font-bold text-xs rounded-xl hover:bg-[#30472C] transition-colors cursor-pointer"
          >
            {t("courseBuilder.backToCourses")}
          </button>
        </div>
      ) : (
        <>
          <CourseBuilderHeader
            courseTitle={form.title ? form.title : (courseId ? "Loading course..." : "New Course")}
            saving={saving}
            submitting={submittingReview}
            onClose={handleCloseAttempt}
            onSave={handleSaveCourse}
            onSubmitForReview={handleSubmitForReview}
          />
          <CourseBuilderWorkflowStepper currentStage={stageFromCourseStatus(courseDetail?.status)} />
          <CourseBuilderHorizontalTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {courseError && (
        <div className="flex items-center gap-2 bg-[#F8E3E3] border border-[#F0C8C0] text-[#A33A2C] rounded-xl px-4 py-3 text-xs font-bold">
          <AlertTriangle className="w-4 h-4" />
          {courseError}
        </div>
      )}

      {activeTab === "Basic Information" && (
        <BasicInfoTabContent
          courseId={courseId}
          thumbnailUrl={thumbnailUrl}
          onThumbnailChange={setThumbnailUrl}
          title={form.title}
          titleAmharic={form.titleAmharic}
          description={form.description}
          prerequisites={form.prerequisites}
          targetAudience={form.targetAudience}
          seoTitle={form.seoTitle}
          seoKeywords={form.seoKeywords}
          onTitleChange={(v) => updateField("title", v)}
          onTitleAmharicChange={(v) => updateField("titleAmharic", v)}
          onDescriptionChange={(v) => updateField("description", v)}
          onPrerequisitesChange={(v) => updateField("prerequisites", v)}
          onTargetAudienceChange={(v) => updateField("targetAudience", v)}
          onSeoTitleChange={(v) => updateField("seoTitle", v)}
          onSeoKeywordsChange={(v) => updateField("seoKeywords", v)}
          hideSeo={isSimpleMode}
        />
      )}

      {activeTab === "Modules & Lessons" && (
        <div className="space-y-4 max-w-4xl">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold font-bricolage text-[#292907]">{t("courseBuilder.curriculumTitle")}</h3>
            <button
              type="button"
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#30402C] text-white font-bold text-xs rounded-xl hover:bg-[#42563A] transition-colors cursor-pointer"
              onClick={() => setLessonDrawer(true)}
            >
              <Plus className="w-3.5 h-3.5" />
              {t("courseBuilder.addLesson")}
            </button>
          </div>
          <CurriculumLessonList
            lessons={lessons}
            courseId={courseId}
            onDeleteLesson={handleDeleteLesson}
            onReorder={handleReorderLessons}
            onUploadFile={handleUploadFile}
          />
        </div>
      )}

      {activeTab !== "Basic Information" && activeTab !== "Modules & Lessons" && (
        <div className="bg-white border border-[#E8E6DC] rounded-2xl p-8 text-center text-xs text-[#77796E] max-w-3xl">
          {t("courseBuilder.configureTab", { tab: activeTab })}
        </div>
      )}

      {lessonDrawer && (
        <LessonAddModal
          onClose={() => setLessonDrawer(false)}
          onSubmit={handleAddLessonSubmit}
        />
      )}

      <ConfirmDialog
        open={!!lessonToDelete}
        title={t("courseBuilder.deleteLessonTitle")}
        highlightText={lessons.find((l) => l.id === lessonToDelete)?.title}
        message={t("courseBuilder.deleteLessonMessage")}
        confirmLabel={t("courseBuilder.deleteLessonConfirm")}
        isPending={isDeletePending}
        onConfirm={confirmDeleteLesson}
        onCancel={() => setLessonToDelete(null)}
      />
    </>
      )}
    </div>
  );
}
