"use client";

import React, { useEffect, useMemo } from "react";
import { useAdminCourseTypesStore } from "@/stores/admin/useAdminCourseTypesStore";
import { useI18n } from "@/i18n";
import { CourseTypeSkeleton } from "./CourseTypeSkeleton";
import { CourseTypeHeader } from "./CourseTypeHeader";
import { CourseTypeStatsCards } from "./CourseTypeStatsCards";
import { CourseTypeToolbar } from "./CourseTypeToolbar";
import { CourseTypeCard } from "./CourseTypeCard";
import { CourseTypeTable } from "./CourseTypeTable";
import { CourseTypeFormModal } from "./CourseTypeFormModal";
import { CourseTypeDetailDrawer } from "./CourseTypeDetailDrawer";

export function AdminCourseTypesManagementView() {
  const {
    courseTypes,
    stats,
    isLoading,
    searchQuery,
    deliveryFilter,
    viewMode,
    selectedCourseType,
    isDrawerOpen,
    isFormOpen,
    editingCourseType,
    fetchCourseTypes,
    createCourseType,
    updateCourseType,
    deleteCourseType,
    openDrawer,
    closeDrawer,
    openForm,
    closeForm,
    setSearchQuery,
    setDeliveryFilter,
    setViewMode,
  } = useAdminCourseTypesStore();

  useEffect(() => {
    fetchCourseTypes();
  }, [fetchCourseTypes]);

  const filteredTypes = useMemo(() => {
    return courseTypes.filter((t) => {
      const matchFilter = deliveryFilter === "All" || t.deliveryMode === deliveryFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.nameAmharic.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q) ||
        t.deliveryMode.toLowerCase().includes(q);
      return matchFilter && matchSearch;
    });
  }, [courseTypes, deliveryFilter, searchQuery]);

  const handleExportCSV = () => {
    const headers = "ID,Name,NameAmharic,Code,DeliveryMode,Courses,Students,Certificate,Attendance,Status\n";
    const rows = filteredTypes
      .map(
        (t) =>
          `"${t.id}","${t.name}","${t.nameAmharic}","${t.code}","${t.deliveryMode}",${t.courseCount},${t.studentCount},${t.hasCertificate},${t.hasAttendance},"${t.status}"`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `course_types_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const { t } = useI18n();

  if (isLoading && courseTypes.length === 0) {
    return <CourseTypeSkeleton />;
  }
  return (
    <div className="space-y-6 font-manrope animate-in fade-in duration-200">
      <CourseTypeHeader
        totalCount={courseTypes.length}
        isLoading={isLoading}
        onRefresh={fetchCourseTypes}
        onExport={handleExportCSV}
      />

      <CourseTypeStatsCards stats={stats} isLoading={isLoading} />

      <CourseTypeToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        deliveryFilter={deliveryFilter}
        onDeliveryFilterChange={setDeliveryFilter}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onAddCourseType={() => openForm()}
      />

      {filteredTypes.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826]">
          <p className="text-sm font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
            {t("adminCourseTypes.emptyState")}
          </p>
          <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-1">
            {t("adminCourseTypes.emptyStateHint")}
          </p>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTypes.map((t) => (
            <CourseTypeCard
              key={t.id}
              courseType={t}
              onInspect={openDrawer}
              onEdit={openForm}
              onDelete={deleteCourseType}
            />
          ))}
        </div>
      ) : (
        <CourseTypeTable
          courseTypes={filteredTypes}
          isLoading={isLoading}
          onInspect={openDrawer}
          onEdit={openForm}
          onDelete={deleteCourseType}
        />
      )}

      {isFormOpen && (
        <CourseTypeFormModal
          key={editingCourseType?.id || "new"}
          courseType={editingCourseType}
          onSave={async (payload) => {
            if (editingCourseType) {
              await updateCourseType(editingCourseType.id, payload);
            } else {
              await createCourseType(payload);
            }
          }}
          onCancel={closeForm}
        />
      )}

      <CourseTypeDetailDrawer
        courseType={selectedCourseType}
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
        onEdit={openForm}
      />
    </div>
  );
}
