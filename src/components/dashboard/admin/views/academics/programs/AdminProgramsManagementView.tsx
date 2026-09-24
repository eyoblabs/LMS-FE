"use client";

import React, { useEffect, useMemo, useCallback } from "react";
import { Layers } from "lucide-react";
import { useAdminProgramsStore } from "@/stores/admin/useAdminProgramsStore";
import { ProgramHeader } from "./ProgramHeader";
import { ProgramStatsCards } from "./ProgramStatsCards";
import { ProgramToolbar } from "./ProgramToolbar";
import { ProgramCard } from "./ProgramCard";
import { ProgramTable } from "./ProgramTable";
import { ProgramDetailDrawer } from "./ProgramDetailDrawer";
import { ProgramFormModal } from "./ProgramFormModal";
import { ProgramSkeleton } from "./ProgramSkeleton";

export function AdminProgramsManagementView() {
  const {
    programs,
    stats,
    isLoading,
    searchQuery,
    typeFilter,
    statusFilter,
    viewMode,
    selectedProgram,
    isDrawerOpen,
    isFormOpen,
    editingProgram,
    fetchPrograms,
    createProgram,
    updateProgram,
    deleteProgram,
    openDrawer,
    closeDrawer,
    openForm,
    closeForm,
    setSearchQuery,
    setTypeFilter,
    setStatusFilter,
    setViewMode,
  } = useAdminProgramsStore();

  useEffect(() => {
    fetchPrograms();
  }, [fetchPrograms]);

  const filteredPrograms = useMemo(() => {
    return programs.filter((p) => {
      const matchType = typeFilter === "All" || p.type === typeFilter;
      const matchStatus = statusFilter === "All" || p.status === statusFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.nameAmharic.toLowerCase().includes(q);
      return matchType && matchStatus && matchQuery;
    });
  }, [programs, typeFilter, statusFilter, searchQuery]);

  const handleExportCsv = useCallback(() => {
    const headers = ["Code", "Name", "Amharic", "Type", "Duration", "Students", "Courses", "Status"];
    const rows = filteredPrograms.map((p) => [
      p.code,
      `"${p.name.replaceAll('"', '""')}"`,
      `"${p.nameAmharic}"`,
      p.type,
      p.duration,
      p.enrolledStudents,
      p.courseCount,
      p.status,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    link.setAttribute("download", `academic_programs_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [filteredPrograms]);

  if (isLoading && programs.length === 0) return <ProgramSkeleton />;

  return (
    <div className="space-y-5 font-manrope">
      <ProgramHeader
        programCount={programs.length}
        isLoading={isLoading}
        onRefresh={fetchPrograms}
        onExport={handleExportCsv}
      />

      <ProgramStatsCards stats={stats} isLoading={isLoading} />

      <ProgramToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onNewProgram={() => openForm()}
      />

      {filteredPrograms.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs">
          <Layers className="w-8 h-8 mx-auto text-[#7A8272] opacity-40 mb-2" />
          <h3 className="font-bold text-sm text-[#1E281C] dark:text-[#ECE9DD]">No programs found</h3>
          <p className="text-xs text-[#7B8573] dark:text-[#9DA694] mt-1">
            Try adjusting your search terms or filters.
          </p>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPrograms.map((prog) => (
            <ProgramCard
              key={prog.id}
              program={prog}
              onInspect={openDrawer}
              onEdit={openForm}
              onDelete={deleteProgram}
            />
          ))}
        </div>
      ) : (
        <ProgramTable
          programs={filteredPrograms}
          isLoading={isLoading}
          onInspect={openDrawer}
          onEdit={openForm}
          onDelete={deleteProgram}
        />
      )}

      <ProgramDetailDrawer
        program={selectedProgram}
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
      />

      {isFormOpen && (
        <ProgramFormModal
          program={editingProgram}
          onSave={(data) => {
            if (editingProgram) {
              updateProgram(editingProgram.id, data);
            } else {
              createProgram(data);
            }
          }}
          onCancel={closeForm}
        />
      )}
    </div>
  );
}
