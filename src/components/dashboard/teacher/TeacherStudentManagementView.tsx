"use client";

import { useState, useEffect, useMemo } from "react";
import { useTeacherStudentsStore, useTeacherCoursesStore } from "@/stores/teacher";
import { StudentDetailPanel, StudentRow } from "./students/StudentDetailPanel";
import { StudentTableView } from "./students/StudentTableView";
import type { TeacherStudentDetail } from "@/types/teacher";
import { useI18n } from "@/i18n";
import { PortalPrintButton } from "@/components/shared/PortalPrintButton";

const AVATAR_COLORS = [
  "bg-[#293728] text-white",
  "bg-[#2E4A43] text-white",
  "bg-[#5B6239] text-white",
  "bg-[#8A5F32] text-white",
  "bg-[#3E5A34] text-white",
];

export function TeacherStudentManagementView() {
  const { t } = useI18n();

  const [viewingStudent, setViewingStudent] = useState<StudentRow | null>(null);
  const [viewingDetail, setViewingDetail] = useState<{
    id: string;
    data: TeacherStudentDetail | null;
  } | null>(null);

  const { students: apiStudents, isLoading, fetchStudents, fetchStudentDetail } =
    useTeacherStudentsStore();
  const { courses: apiCourses, fetchCourses } = useTeacherCoursesStore();

  useEffect(() => {
    fetchStudents();
    fetchCourses();
  }, [fetchStudents, fetchCourses]);

  const handleViewStudent = async (row: StudentRow) => {
    setViewingStudent(row);
    setViewingDetail({ id: row.id, data: null });
    const data = await fetchStudentDetail(row.id);
    setViewingDetail({ id: row.id, data });
  };

  // Map courses lookup
  const courseMap = useMemo(() => {
    const map = new Map<string, string>();
    apiCourses.forEach((c) => {
      map.set(c.id, c.title);
    });
    return map;
  }, [apiCourses]);

  // Convert API student data to UI StudentRow models
  const studentsData: StudentRow[] = useMemo(() => {
    if (!apiStudents || apiStudents.length === 0) {
      return [];
    }
    return apiStudents.map((s, i) => {
      // Resolve course name
      let courseTitle = t("students.fallbackCourse");
      if (s.enrolledCourses && s.enrolledCourses.length > 0) {
        const resolved = s.enrolledCourses
          .map((cId) => courseMap.get(cId) || cId)
          .filter(Boolean);
        if (resolved.length > 0) {
          courseTitle = resolved.join(", ");
        }
      } else if (apiCourses.length > 0) {
        courseTitle = apiCourses[i % apiCourses.length].title;
      }

      const progress = s.progress ?? 0;
      const grade =
        progress >= 85 ? "A" : progress >= 70 ? "B" : progress >= 50 ? "C" : "D";

      const category = progress < 50 ? "At Risk" : courseTitle;

      return {
        id: s.id,
        name: `${s.firstName || ""} ${s.lastName || ""}`.trim() || s.email,
        initials: `${s.firstName?.[0] || "S"}${s.lastName?.[0] || "T"}`.toUpperCase(),
        avatarBg: AVATAR_COLORS[i % AVATAR_COLORS.length],
        course: courseTitle,
        progress,
        attendance: "100%",
        grade,
        lastActivity: s.lastActive
          ? new Date(s.lastActive).toLocaleDateString()
          : t("students.fallbackRecently"),
        category,
      };
    });
  }, [apiStudents, apiCourses, courseMap, t]);

  // Extract distinct course names for tabs & dropdown
  const distinctCourses = useMemo(() => {
    const courses = new Set<string>();
    studentsData.forEach((s) => {
      if (s.course && s.course !== t("students.fallbackCourse")) {
        courses.add(s.course);
      }
    });
    return Array.from(courses);
  }, [studentsData, t]);

  return (
    <div className="content p-4 sm:p-6 space-y-6 w-full animate-fadeIn">
      {/* Header */}
      <section className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            {t("students.title")}
          </h1>
          <p className="text-xs text-[#77796E] mt-1.5">
            {t("students.subtitle")}
          </p>
        </div>
        <PortalPrintButton label={t("simplePrint.printRoster")} />
      </section>

      {/* Main Student Table with filters, tabs, sorting, selection & skeleton */}
      <StudentTableView
        students={studentsData}
        distinctCourses={distinctCourses}
        isLoading={isLoading}
        onViewStudent={handleViewStudent}
        viewingStudentId={viewingStudent?.id ?? null}
      />

      {/* Right Side Detail Drawer */}
      {viewingStudent && (
        <StudentDetailPanel
          student={viewingStudent}
          detail={viewingDetail?.id === viewingStudent.id ? viewingDetail.data : null}
          onClose={() => {
            setViewingStudent(null);
            setViewingDetail(null);
          }}
        />
      )}
    </div>
  );
}
