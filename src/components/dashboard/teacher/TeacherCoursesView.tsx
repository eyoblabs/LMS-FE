"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { TeacherModal } from "@/data/data";
import { useTeacherCoursesStore } from "@/stores/teacher";
import { useI18n } from "@/i18n";
import { CourseCardItem, CourseCardData } from "./courses/CourseCardItem";
import { CourseFilterBar, StatusTabKey, FilterPillKey } from "./courses/CourseFilterBar";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

interface TeacherCoursesViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
  onOpenBuilder: (courseId?: string) => void;
  onOpenCreateWizard: () => void;
}

export function TeacherCoursesView({ onOpenBuilder, onOpenCreateWizard }: TeacherCoursesViewProps) {
  const router = useRouter();
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<StatusTabKey>("All Courses");
  const [activePill, setActivePill] = useState<FilterPillKey>("all");
  const [courseToDelete, setCourseToDelete] = useState<CourseCardData | null>(null);
  const [isDeletePending, setIsDeletePending] = useState(false);

  const { courses: apiCourses, isLoading, fetchCourses, archiveCourse, restoreCourse, deleteCourse } = useTeacherCoursesStore();

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const allCourses: CourseCardData[] =
    apiCourses?.map((c, i) => ({
      id: c.id,
      title: c.title,
      type: (c.category?.toLowerCase().includes("long")
        ? "Long-Term Program"
        : "Short Course") as CourseCardData["type"],
      delivery: (c.category?.toLowerCase().includes("long")
        ? "Assisted · Gemgami"
        : "Self-Service") as CourseCardData["delivery"],
      categoryName: c.category || "General",
      status: (c.status === "Published"
        ? "Published"
        : c.status === "Draft"
        ? "Draft"
        : c.status === "Archived"
        ? "Archived"
        : "Under Review") as CourseCardData["status"],
      studentsCount: c.students || 0,
      updatedTimeAgo: "Recently",
      bannerClass: ["bg-[#293C26]", "bg-[#253F2A]", "bg-[#4A6540]"][i % 3],
      thumbnail: c.thumbnail,
    })) || [];

  const tabCounts: Record<StatusTabKey, number> = {
    "All Courses": allCourses.length,
    Drafts: allCourses.filter((c) => c.status === "Draft").length,
    "Under Review": allCourses.filter((c) => c.status === "Under Review").length,
    "Needs Revision": allCourses.filter((c) => c.status === "Needs Revision").length,
    Published: allCourses.filter((c) => c.status === "Published").length,
    Archived: allCourses.filter((c) => c.status === "Archived").length,
  };

  const filteredCourses = allCourses.filter((course) => {
    if (activeTab === "Drafts" && course.status !== "Draft") return false;
    if (activeTab === "Under Review" && course.status !== "Under Review") return false;
    if (activeTab === "Needs Revision" && course.status !== "Needs Revision") return false;
    if (activeTab === "Published" && course.status !== "Published") return false;
    if (activeTab === "Archived" && course.status !== "Archived") return false;

    if (activePill === "long-term" && course.type !== "Long-Term Program") return false;
    if (activePill === "short" && course.type !== "Short Course") return false;
    if (activePill === "self-service" && !course.delivery.includes("Self-Service")) return false;
    if (activePill === "assisted" && !course.delivery.includes("Assisted")) return false;

    return true;
  });

  const confirmDeleteCourse = async () => {
    if (!courseToDelete) return;
    setIsDeletePending(true);
    await deleteCourse(courseToDelete.id);
    setIsDeletePending(false);
    setCourseToDelete(null);
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* Header */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            {t("courses.title")}
          </h1>
          <p className="text-xs text-[#77796E] mt-1.5">
            {t("courses.subtitle")}
          </p>
        </div>
        <button
          type="button"
          data-tour="create-course-btn"
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-xl hover:bg-[#42563A] transition-colors cursor-pointer shadow-sm"
          onClick={onOpenCreateWizard}
        >
          <Plus className="w-4 h-4" />
          {t("courses.createCourse")}
        </button>
      </section>
      {/* Tabs & Filter Pills */}
      <CourseFilterBar
        activeTab={activeTab}
        activePill={activePill}
        tabCounts={tabCounts}
        onTabChange={setActiveTab}
        onPillChange={setActivePill}
      />

      {isLoading && (
        <div className="flex justify-center items-center py-10">
          <div className="h-6 w-6 animate-spin rounded-full border-3 border-[#30402C] border-t-transparent" />
        </div>
      )}

      {/* Course Cards Grid */}
      {filteredCourses.length === 0 && !isLoading ? (
        allCourses.length === 0 ? (
          <div className="py-14 text-center bg-white border border-dashed border-[#D8D8CC] rounded-2xl">
            <p className="font-bricolage text-base font-semibold text-[#38452E]">{t("courses.noCoursesTitle")}</p>
            <p className="text-xs text-[#77796E] mt-1 max-w-md mx-auto leading-relaxed">
              {t("courses.noCoursesBody")}
            </p>
            <button
              type="button"
              onClick={onOpenCreateWizard}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-xl hover:bg-[#42563A] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {t("courses.createFirst")}
            </button>
          </div>
        ) : (
          <div className="py-16 text-center text-xs text-[#77796E] bg-white border border-dashed border-[#D8D8CC] rounded-2xl">
            {t("courses.noMatches")}
          </div>
        )
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCourses.map((c) => (
            <CourseCardItem
              key={c.id}
              course={c}
              onOpenBuilder={onOpenBuilder}
              onPreview={(id) => router.push(`/dashboard/teacher/courses/${id}/preview`)}
              onAnalytics={() => router.push("/dashboard/teacher/analytics")}
              onArchive={(id) => {
                archiveCourse(id);
                setActiveTab("Archived");
              }}
              onRestore={(id) => {
                restoreCourse(id);
                setActiveTab("All Courses");
              }}
              onDelete={(id) => {
                const target = filteredCourses.find((c) => c.id === id) ?? null;
                setCourseToDelete(target);
              }}
            />
          ))}
        </div>
      )}

      {/* Create Course Wizard Modal (shared, hosted in TeacherPortalShell) */}

      <ConfirmDialog
        open={!!courseToDelete}
        title={t("courses.deleteCourseTitle")}
        highlightText={courseToDelete?.title}
        message={t("courses.deleteCourseMessage")}
        confirmLabel={t("courses.deleteCourseConfirm")}
        isPending={isDeletePending}
        onConfirm={confirmDeleteCourse}
        onCancel={() => setCourseToDelete(null)}
      />
    </div>
  );
}
