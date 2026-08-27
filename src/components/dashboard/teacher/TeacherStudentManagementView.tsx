"use client";

import React, { useState, useEffect } from "react";
import { Filter, Download } from "lucide-react";
import { useTeacherStudentsStore } from "@/stores/teacher";
import { StudentDetailPanel, StudentRow } from "./students/StudentDetailPanel";
import { StudentTableHeader } from "./students/StudentTableHeader";
import { StudentTableRow } from "./students/StudentTableRow";
import { useI18n } from "@/i18n";

const AVATAR_COLORS = [
  "bg-[#293728] text-white",
  "bg-[#2E4A43] text-white",
  "bg-[#5B6239] text-white",
  "bg-[#8A5F32] text-white",
  "bg-[#3E5A34] text-white",
];

const fallbackStudents: StudentRow[] = [
  {
    id: "st-1",
    name: "Yonas Tesfaye",
    initials: "YT",
    avatarBg: AVATAR_COLORS[0],
    course: "Qene Composition",
    progress: 82,
    attendance: "96%",
    grade: "A-",
    lastActivity: "Today",
    category: "Qene Composition",
  },
  {
    id: "st-2",
    name: "Selamawit Fikru",
    initials: "SF",
    avatarBg: AVATAR_COLORS[1],
    course: "Ge'ez Language L1",
    progress: 64,
    attendance: "88%",
    grade: "B+",
    lastActivity: "Yesterday",
    category: "Ge'ez Language L1",
  },
  {
    id: "st-3",
    name: "Bereket Assefa",
    initials: "BA",
    avatarBg: AVATAR_COLORS[2],
    course: "Qene Composition",
    progress: 45,
    attendance: "70%",
    grade: "C",
    lastActivity: "3 days ago",
    category: "Qene Composition",
  },
  {
    id: "st-4",
    name: "Hiwot Girma",
    initials: "HG",
    avatarBg: AVATAR_COLORS[3],
    course: "Ge'ez Language L1",
    progress: 97,
    attendance: "100%",
    grade: "A",
    lastActivity: "Today",
    category: "Ge'ez Language L1",
  },
  {
    id: "st-5",
    name: "Dawit Alemayehu",
    initials: "DA",
    avatarBg: AVATAR_COLORS[4],
    course: "Qene Composition",
    progress: 28,
    attendance: "55%",
    grade: "D",
    lastActivity: "1 week ago",
    category: "At Risk",
  },
];

type TabKey = "All" | "Qene Composition" | "Ge'ez Language L1" | "At Risk";

export function TeacherStudentManagementView() {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<TabKey>("All");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [viewingStudent, setViewingStudent] = useState<StudentRow | null>(null);
  const { students: apiStudents, isLoading, fetchStudents } = useTeacherStudentsStore();

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const studentsData: StudentRow[] =
    apiStudents && apiStudents.length > 0
      ? apiStudents.map((s, i) => ({
          id: s.id,
          name: `${s.firstName} ${s.lastName}`.trim() || s.email,
          initials: `${s.firstName?.[0] || "S"}${s.lastName?.[0] || "T"}`.toUpperCase(),
          avatarBg: AVATAR_COLORS[i % AVATAR_COLORS.length],
          course: t("students.fallbackCourse"),
          progress: s.progress || 0,
          attendance: "100%",
          grade: "A",
          lastActivity: s.lastActive
            ? new Date(s.lastActive).toLocaleDateString()
            : t("students.fallbackRecently"),
          category: "All",
        }))
      : fallbackStudents;

  const tabCounts = {
    All: studentsData.length,
    "Qene Composition": studentsData.filter((s) => s.category === "Qene Composition").length,
    "Ge'ez Language L1": studentsData.filter((s) => s.category === "Ge'ez Language L1").length,
    "At Risk": studentsData.filter((s) => s.category === "At Risk").length,
  };

  const filtered =
    activeTab === "All"
      ? studentsData
      : studentsData.filter((s) => s.category === activeTab);

  const toggleSelectAll = () => {
    setSelectedIds(
      selectedIds.length === filtered.length ? [] : filtered.map((s) => s.id)
    );
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const tabs: { label: string; key: TabKey }[] = [
    { label: t("students.tabAll", { count: tabCounts.All }), key: "All" },
    { label: t("students.tabQeneComposition", { count: tabCounts["Qene Composition"] }), key: "Qene Composition" },
    { label: t("students.tabGeezLanguage", { count: tabCounts["Ge'ez Language L1"] }), key: "Ge'ez Language L1" },
    { label: t("students.tabAtRisk", { count: tabCounts["At Risk"] }), key: "At Risk" },
  ];

  return (
    <div className="content p-4 sm:p-6 space-y-6 w-full animate-fadeIn">
      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight italic">
            {t("students.title")}
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            {t("students.subtitle")}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <Filter className="w-3.5 h-3.5" />
            {t("students.filter")}
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            {t("students.exportCsv")}
          </button>
        </div>
      </section>

      {/* Tabs */}
      <div className="border-b border-[#E8E6DC] flex gap-4 sm:gap-6 text-xs font-semibold overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`pb-3 whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === tab.key
                ? "border-b-2 border-[#30402C] text-[#292907] font-bold"
                : "text-[#77796E] hover:text-[#292907]"
            }`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {isLoading && (
        <div className="flex justify-center items-center py-6">
          <div className="h-6 w-6 animate-spin rounded-full border-3 border-[#30402C] border-t-transparent" />
        </div>
      )}

      {/* Table */}
      <div className="bg-white border border-[#E8E6DC] rounded-2xl overflow-x-auto shadow-xs">
        <table className="w-full text-left border-collapse text-xs">
          <StudentTableHeader
            allSelected={
              selectedIds.length === filtered.length && filtered.length > 0
            }
            onToggleSelectAll={toggleSelectAll}
          />
          <tbody className="divide-y divide-[#EFEEE7]">
            {filtered.map((row) => (
              <StudentTableRow
                key={row.id}
                row={row}
                isSelected={selectedIds.includes(row.id)}
                isViewing={viewingStudent?.id === row.id}
                onToggleSelect={toggleSelect}
                onViewStudent={setViewingStudent}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Right Side Detail Drawer */}
      {viewingStudent && (
        <StudentDetailPanel
          student={viewingStudent}
          onClose={() => setViewingStudent(null)}
        />
      )}
    </div>
  );
}
