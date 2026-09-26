"use client";

import React, { useEffect, useMemo, useCallback } from "react";
import { useAdminCoursesStore } from "@/stores/admin/useAdminCoursesStore";
import { CourseOversightHeader } from "./CourseOversightHeader";
import { CourseOversightStatsCards } from "./CourseOversightStatsCards";
import { CourseOversightToolbar } from "./CourseOversightToolbar";
import { CourseTable } from "./CourseTable";
import { CourseGrid } from "./CourseGrid";
import { CourseDetailDrawer } from "./CourseDetailDrawer";
import { CourseActionModals } from "./CourseActionModals";
import { CourseSkeleton } from "./CourseSkeleton";
import { exportCoursesCsv } from "./courseCsvExport";
import { useI18n, INTL_LOCALE } from "@/i18n";

interface AdminCoursesManagementViewProps {
  subItem?: string;
}

export function AdminCoursesManagementView({ subItem }: AdminCoursesManagementViewProps) {
  const {
    courses,
    stats,
    isLoading,
    isActionLoading,
    searchQuery,
    statusFilter,
    categoryFilter,
    courseTypeFilter,
    sortBy,
    viewMode,
    selectedCourse,
    isDrawerOpen,
    activeModal,
    fetchCourses,
    publishCourse,
    unpublishCourse,
    archiveCourse,
    restoreCourse,
    approveCourse,
    openDrawer,
    closeDrawer,
    openModal,
    closeModal,
    setSearchQuery,
    setStatusFilter,
    setCategoryFilter,
    setCourseTypeFilter,
    setSortBy,
    setViewMode,
  } = useAdminCoursesStore();
  const { language } = useI18n();

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  // Sync subItem to initial filters if navigated directly
  useEffect(() => {
    if (subItem === "archive") {
      setStatusFilter("Archived");
    } else if (subItem === "restore") {
      setStatusFilter("Archived");
    } else if (subItem === "emergency-unpublish") {
      setStatusFilter("Published");
    } else if (subItem === "override-approval") {
      setStatusFilter("In Review");
    }
  }, [subItem, setStatusFilter]);

  // Client-side filtering & sorting
  const filteredCourses = useMemo(() => {
    return courses
      .filter((c) => {
        const matchStatus = statusFilter === "All" || c.status === statusFilter;
        const matchCategory = categoryFilter === "All" || c.category.toLowerCase() === categoryFilter.toLowerCase();
        const matchType = courseTypeFilter === "All" || c.courseType === courseTypeFilter;

        const q = searchQuery.toLowerCase().trim();
        const matchSearch =
          !q ||
          c.title.toLowerCase().includes(q) ||
          c.titleAmharic.toLowerCase().includes(q) ||
          (c.teacherName || "").toLowerCase().includes(q) ||
          (c.teacherEmail || "").toLowerCase().includes(q) ||
          (c.programName || "").toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q);

        return matchStatus && matchCategory && matchType && matchSearch;
      })
      .sort((a, b) => {
        if (sortBy === "title")
          return a.title.localeCompare(b.title, INTL_LOCALE[language]);
        if (sortBy === "oldest") return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        if (sortBy === "students") return (b.students || 0) - (a.students || 0);
        if (sortBy === "lessons") return (b.lessonsCount || 0) - (a.lessonsCount || 0);
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [courses, statusFilter, categoryFilter, courseTypeFilter, searchQuery, sortBy, language]);

  const handleExportCsv = useCallback(() => {
    exportCoursesCsv(filteredCourses);
  }, [filteredCourses]);

  if (isLoading && courses.length === 0) {
    return <CourseSkeleton />;
  }

  return (
    <div className="space-y-5 font-manrope">
      <CourseOversightHeader
        courseCount={courses.length}
        isLoading={isLoading}
        onRefresh={fetchCourses}
        onExport={handleExportCsv}
      />

      <CourseOversightStatsCards stats={stats} isLoading={isLoading} />

      <CourseOversightToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        categoryFilter={categoryFilter}
        onCategoryFilterChange={setCategoryFilter}
        courseTypeFilter={courseTypeFilter}
        onCourseTypeFilterChange={setCourseTypeFilter}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {viewMode === "table" ? (
        <CourseTable
          courses={filteredCourses}
          isLoading={isLoading}
          onOpenDrawer={openDrawer}
          onOpenModal={openModal}
        />
      ) : (
        <CourseGrid
          courses={filteredCourses}
          isLoading={isLoading}
          onOpenDrawer={openDrawer}
          onOpenModal={openModal}
        />
      )}

      <CourseDetailDrawer
        course={selectedCourse}
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
        onOpenModal={openModal}
      />

      <CourseActionModals
        activeModal={activeModal}
        isLoading={isActionLoading}
        onClose={closeModal}
        onConfirmPublish={publishCourse}
        onConfirmUnpublish={unpublishCourse}
        onConfirmArchive={archiveCourse}
        onConfirmRestore={restoreCourse}
        onConfirmApprove={approveCourse}
      />
    </div>
  );
}
