"use client";

import React, { useState, useEffect } from "react";
import { Plus, RotateCw } from "lucide-react";
import { TeacherModal } from "@/data/data";
import { useTeacherCoursesStore } from "@/stores/teacher";
import { CourseCardItem, CourseCardData } from "./courses/CourseCardItem";
import { CourseFilterBar, StatusTabKey, FilterPillKey } from "./courses/CourseFilterBar";
import { CreateCourseWizardModal } from "./courses/create-wizard/CreateCourseWizardModal";

interface TeacherCoursesViewProps {
  onOpenModal: (modal: TeacherModal) => void;
  onOpenBuilder: (courseId?: string) => void;
}

const mockCourses: CourseCardData[] = [
  {
    id: "course-1",
    title: "ቅኔ ቤት — Foundations of Qene Composition",
    titleAmharic: "የቅኔ ጥናት መሠረት",
    type: "Long-Term Program",
    delivery: "Assisted · Gemgami",
    categoryName: "ቅኔ ቤት",
    status: "Published",
    studentsCount: 214,
    updatedTimeAgo: "2 days ago",
    bannerColor: "#293C26",
  },
  {
    id: "course-2",
    title: "ነገረ ማርያም — Mariology Short Course",
    titleAmharic: "ነገረ ማርያም",
    type: "Short Course",
    delivery: "Self-Service",
    categoryName: "ነገረ ማርያም",
    status: "Under Review",
    studentsCount: 0,
    updatedTimeAgo: "5 hours ago",
    bannerColor: "#253F2A",
  },
  {
    id: "course-3",
    title: "ዜማ ቤት — Introductory Hymnody",
    titleAmharic: "የዜማ ጥናት መግቢያ",
    type: "Long-Term Program",
    delivery: "Self-Service",
    categoryName: "ዜማ ቤት",
    status: "Draft",
    progressPercent: 42,
    studentsCount: 0,
    updatedTimeAgo: "Yesterday",
    bannerColor: "#4A6540",
  },
];

export function TeacherCoursesView({ onOpenModal, onOpenBuilder }: TeacherCoursesViewProps) {
  const [activeTab, setActiveTab] = useState<StatusTabKey>("All Courses");
  const [activePill, setActivePill] = useState<FilterPillKey>("all");
  const [simulating, setSimulating] = useState(false);
  const [forceEmpty, setForceEmpty] = useState(false);
  const [wizardOpen, setWizardOpen] = useState(false);

  const { courses: apiCourses, isLoading, fetchCourses } = useTeacherCoursesStore();

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const allCourses: CourseCardData[] =
    apiCourses && apiCourses.length > 0
      ? apiCourses.map((c, i) => ({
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
        }))
      : mockCourses;

  const tabCounts: Record<StatusTabKey, number> = {
    "All Courses": allCourses.length,
    Drafts: allCourses.filter((c) => c.status === "Draft").length,
    "Under Review": allCourses.filter((c) => c.status === "Under Review").length,
    "Needs Revision": allCourses.filter((c) => c.status === "Needs Revision").length,
    Published: allCourses.filter((c) => c.status === "Published").length,
    Archived: allCourses.filter((c) => c.status === "Archived").length,
  };

  const filteredCourses = allCourses.filter((course) => {
    if (forceEmpty) return false;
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

  const handleSimulateLoading = () => {
    setSimulating(true);
    setTimeout(() => setSimulating(false), 800);
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* Header */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            My Courses
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            Manage your long-term programs and short courses across every stage of the publishing workflow.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
            onClick={handleSimulateLoading}
          >
            <RotateCw className={`w-3.5 h-3.5 ${simulating ? "animate-spin" : ""}`} />
            Simulate loading
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-xl hover:bg-[#42563A] transition-colors cursor-pointer shadow-sm"
            onClick={() => setWizardOpen(true)}
          >
            <Plus className="w-4 h-4" />
            Create Course
          </button>
        </div>
      </section>

      {/* Tabs & Filter Pills */}
      <CourseFilterBar
        activeTab={activeTab}
        activePill={activePill}
        tabCounts={tabCounts}
        onTabChange={setActiveTab}
        onPillChange={setActivePill}
        onPreviewEmpty={() => setForceEmpty(!forceEmpty)}
      />

      {(isLoading || simulating) && (
        <div className="flex justify-center items-center py-10">
          <div className="h-6 w-6 animate-spin rounded-full border-3 border-[#30402C] border-t-transparent" />
        </div>
      )}

      {/* Course Cards Grid */}
      {filteredCourses.length === 0 && !isLoading && !simulating ? (
        <div className="py-16 text-center text-xs text-[#77796E] bg-white border border-dashed border-[#D8D8CC] rounded-2xl">
          No courses match your filter criteria.
        </div>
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
