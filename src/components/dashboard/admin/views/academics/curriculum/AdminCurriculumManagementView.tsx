"use client";

import React, { useEffect, useMemo, useCallback } from "react";
import { BookMarked } from "lucide-react";
import { useAdminCurriculumStore } from "@/stores/admin/useAdminCurriculumStore";
import { useAdminProgramsStore } from "@/stores/admin/useAdminProgramsStore";
import { CurriculumHeader } from "./CurriculumHeader";
import { CurriculumStatsCards } from "./CurriculumStatsCards";
import { CurriculumToolbar } from "./CurriculumToolbar";
import { CurriculumCard } from "./CurriculumCard";
import { CurriculumTable } from "./CurriculumTable";
import { CurriculumDetailDrawer } from "./CurriculumDetailDrawer";
import { CurriculumFormModal } from "./CurriculumFormModal";
import { CurriculumSkeleton } from "./CurriculumSkeleton";

export function AdminCurriculumManagementView() {
  const {
    modules,
    stats,
    isLoading,
    searchQuery,
    programFilter,
    yearFilter,
    statusFilter,
    viewMode,
    selectedModule,
    isDrawerOpen,
    isFormOpen,
    editingModule,
    fetchCurriculum,
    createModule,
    updateModule,
    deleteModule,
    openDrawer,
    closeDrawer,
    openForm,
    closeForm,
    setSearchQuery,
    setProgramFilter,
    setYearFilter,
    setStatusFilter,
    setViewMode,
  } = useAdminCurriculumStore();

  const { programs, fetchPrograms } = useAdminProgramsStore();

  useEffect(() => {
    fetchCurriculum();
    if (programs.length === 0) {
      fetchPrograms();
    }
  }, [fetchCurriculum, fetchPrograms, programs.length]);

  const programsList = useMemo(() => {
    if (programs.length > 0) {
      return programs.map((p) => ({ id: p.id, name: p.name }));
    }
    return [
      { id: "prog-zema", name: "Zema Bet — Liturgical Chants & Digua" },
      { id: "prog-qene", name: "Qene Bet — Poetry & Rhetoric" },
      { id: "prog-metsihaf", name: "Metsihaf Bet — Biblical Hermeneutics" },
      { id: "prog-liturgy", name: "Liturgical Studies & Ecclesiastical Law" },
    ];
  }, [programs]);

  const filteredModules = useMemo(() => {
    return modules.filter((m) => {
      const matchProgram = programFilter === "All" || m.programId === programFilter;
      const matchYear = yearFilter === "All" || m.academicYear === yearFilter;
      const matchStatus = statusFilter === "All" || m.status === statusFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchQuery =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.code.toLowerCase().includes(q) ||
        m.titleAmharic.toLowerCase().includes(q) ||
        m.competencies.some((c) => c.toLowerCase().includes(q));

      return matchProgram && matchYear && matchStatus && matchQuery;
    });
  }, [modules, programFilter, yearFilter, statusFilter, searchQuery]);

  const handleExportCsv = useCallback(() => {
    const headers = [
      "Code",
      "Title",
      "Amharic",
      "Program",
      "Year",
      "Semester",
      "Credits",
      "LectureHours",
      "PracticalHours",
      "Lessons",
      "Status",
    ];
    const rows = filteredModules.map((m) => [
      m.code,
      `"${m.title.replaceAll('"', '""')}"`,
      `"${m.titleAmharic}"`,
      `"${m.programName}"`,
      m.academicYear,
      m.semester,
      m.credits,
      m.lectureHours,
      m.practicalHours,
      m.totalLessons,
      m.status,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    link.setAttribute("download", `academic_curriculum_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [filteredModules]);

  if (isLoading && modules.length === 0) {
    return <CurriculumSkeleton />;
  }

  return (
    <div className="space-y-5 font-manrope">
      <CurriculumHeader
        moduleCount={modules.length}
        isLoading={isLoading}
        onRefresh={fetchCurriculum}
        onExport={handleExportCsv}
        onNewModule={() => openForm()}
      />

      <CurriculumStatsCards stats={stats} isLoading={isLoading} />

      <CurriculumToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        programFilter={programFilter}
        onProgramFilterChange={setProgramFilter}
        yearFilter={yearFilter}
        onYearFilterChange={setYearFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        programsList={programsList}
      />

      {filteredModules.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs">
          <BookMarked className="w-8 h-8 mx-auto text-[#7A8272] opacity-40 mb-2" />
          <h3 className="font-bold text-sm text-[#1E281C] dark:text-[#ECE9DD]">
            No curriculum modules found
          </h3>
          <p className="text-xs text-[#7B8573] dark:text-[#9DA694] mt-1">
            Try adjusting your search terms or filters.
          </p>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredModules.map((mod) => (
            <CurriculumCard
              key={mod.id}
              module={mod}
              onInspect={openDrawer}
              onEdit={openForm}
              onDelete={deleteModule}
            />
          ))}
        </div>
      ) : (
        <CurriculumTable
          modules={filteredModules}
          isLoading={isLoading}
          onInspect={openDrawer}
          onEdit={openForm}
          onDelete={deleteModule}
        />
      )}

      <CurriculumDetailDrawer
        module={selectedModule}
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
      />

      {isFormOpen && (
        <CurriculumFormModal
          module={editingModule}
          programsList={programsList}
          onSave={(data) => {
            if (editingModule) {
              updateModule(editingModule.id, data);
            } else {
              createModule(data);
            }
          }}
          onCancel={closeForm}
        />
      )}
    </div>
  );
}
