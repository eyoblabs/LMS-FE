"use client";

import React, { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { TeacherModal } from "@/data/data";
import { useTeacherCoursesStore } from "@/stores/teacher";
import { CourseCardItem, CourseCardData } from "./courses/CourseCardItem";
import { CourseFilterBar, StatusTabKey, FilterPillKey } from "./courses/CourseFilterBar";
import { CreateCourseWizardModal } from "./courses/create-wizard/CreateCourseWizardModal";

interface TeacherCoursesViewProps {
  onOpenModal: (modal: TeacherModal) => void;
  onOpenBuilder: (courseId?: string) => void;
}

export function TeacherCoursesView({ onOpenModal, onOpenBuilder }: TeacherCoursesViewProps) {
  const [activeTab, setActiveTab] = useState<StatusTabKey>("All Courses");
  const [activePill, setActivePill] = useState<FilterPillKey>("all");
  const [wizardOpen, setWizardOpen] = useState(false);
  const [legendDismissed, setLegendDismissed] = useState(false);

  const { courses: apiCourses, isLoading, fetchCourses } = useTeacherCoursesStore();

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  // Hydrate after first paint to avoid SSR/hydration mismatch.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        setLegendDismissed(window.localStorage.getItem("gubaye-courses-legend-dismissed") === "1");
      } catch {
        // storage unavailable - show legend
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const dismissLegend = () => {
    setLegendDismissed(true);
    try {
      window.localStorage.setItem("gubaye-courses-legend-dismissed", "1");
    } catch {
      // ignore
    }
  };

  const allCourses: CourseCardData[] =
    apiCourses?.map((c, i) => ({
      id: c.id,
      title: c.title,
      type: (c.category?.toLowerCase().includes("long")
        ? "Long-Term Program"
        : "Short Course") as CourseCardData["type"],
      delivery: "Assisted · Gemgami" as const,
      categoryName: c.category || "General",
      status: (c.status === "Published"
        ? "Published"
        : c.status === "Draft"
        ? "Draft"
        : "Under Review") as CourseCardData["status"],
      studentsCount: c.students || 0,
      updatedTimeAgo: "Recently",
      bannerColor: ["#293C26", "#253F2A", "#4A6540"][i % 3],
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

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* Header */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            My Courses
          </h1>
          <p className="text-xs text-[#77796E] mt-1.5">
            Manage your long-term programs and short courses across every stage of the publishing workflow.
          </p>
        </div>
        <button
          type="button"
          data-tour="create-course-btn"
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-xl hover:bg-[#42563A] transition-colors cursor-pointer shadow-sm"
          onClick={() => setWizardOpen(true)}
        >
          <Plus className="w-4 h-4" />
          Create Course
        </button>
      </section>

      {/* STATUS LIFECYCLE EXPLAINER - the #1 confusion point */}
      {!legendDismissed && (
        <div className="flex items-start justify-between gap-3 bg-[#F5F8EE] border border-[#D6DCBF] rounded-xl px-4 py-3">
          <div className="font-manrope text-xs leading-relaxed text-[#38452E]">
            <b className="text-[#292907]">How publishing works:</b>{" "}
            <span className="font-bold">Draft</span> = only you see it ·{" "}
            <span className="font-bold">Under Review</span> = our team is approving it (usually 1–2
            days) · <span className="font-bold">Needs Revision</span> = open the builder, fix the
            requested changes and resubmit ·{" "}
            <span className="font-bold">Published</span> = live for students.
          </div>
          <button
            type="button"
            onClick={dismissLegend}
            aria-label="Dismiss explainer"
            className="font-manrope text-xs text-[#A1A397] hover:text-[#292907] cursor-pointer shrink-0"
          >
            âœ•
          </button>
        </div>
      )}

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
            <p className="font-bricolage text-base font-semibold text-[#38452E]">No courses yet</p>
            <p className="text-xs text-[#77796E] mt-1 max-w-md mx-auto leading-relaxed">
              Your first course starts as a draft. Add curriculum and videos in the builder, then
              submit it for review to publish.
            </p>
            <button
              type="button"
              onClick={() => setWizardOpen(true)}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-xl hover:bg-[#42563A] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Create your first course
            </button>
          </div>
        ) : (
          <div className="py-16 text-center text-xs text-[#77796E] bg-white border border-dashed border-[#D8D8CC] rounded-2xl">
            No courses match your filter criteria.
          </div>
        )
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCourses.map((c) => (
            <CourseCardItem
              key={c.id}
              course={c}
              onOpenBuilder={onOpenBuilder}
              onPreview={(id) => onOpenBuilder(id)}
            />
          ))}
        </div>
      )}

      {/* Create Course Wizard Modal */}
      {wizardOpen && (
        <CreateCourseWizardModal
          onClose={() => setWizardOpen(false)}
          onSuccess={(newId) => {
            fetchCourses();
            onOpenBuilder(newId);
          }}
        />
      )}
    </div>
  );
}
