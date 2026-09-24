"use client";

import React, { useEffect, useMemo, useCallback } from "react";
import { useAdminCurriculumStore } from "@/stores/admin/useAdminCurriculumStore";
import { useAdminProgramsStore } from "@/stores/admin/useAdminProgramsStore";
import { CurriculumHeader } from "./CurriculumHeader";
import { CurriculumStatsCards } from "./CurriculumStatsCards";
import { CurriculumToolbar } from "./CurriculumToolbar";
import { CurriculumContent } from "./CurriculumContent";
import { CurriculumDetailDrawer } from "./CurriculumDetailDrawer";
import { CurriculumFormModal } from "./CurriculumFormModal";
import { CurriculumSkeleton } from "./CurriculumSkeleton";
import { exportCurriculumCsv } from "./curriculumCsvExport";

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
    if (programs.length === 0) fetchPrograms();
  }, [fetchCurriculum, fetchPrograms, programs.length]);

  const programsList = useMemo(() => {
    if (programs.length > 0) return programs.map((p) => ({ id: p.id, name: p.name }));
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
    exportCurriculumCsv(filteredModules);
  }, [filteredModules]);

  if (isLoading && modules.length === 0) return <CurriculumSkeleton />;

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

      <CurriculumContent
        modules={filteredModules}
        viewMode={viewMode}
        isLoading={isLoading}
        onInspect={openDrawer}
        onEdit={openForm}
        onDelete={deleteModule}
      />

      <CurriculumDetailDrawer module={selectedModule} isOpen={isDrawerOpen} onClose={closeDrawer} />

      {isFormOpen && (
        <CurriculumFormModal
          module={editingModule}
          programsList={programsList}
          onSave={(data) => {
            if (editingModule) updateModule(editingModule.id, data);
            else createModule(data);
          }}
          onCancel={closeForm}
        />
      )}
    </div>
  );
}
