"use client";

import { useState, useMemo } from "react";
import { Filter, Download, Search, X, CheckSquare } from "lucide-react";
import { toast } from "sonner";
import { StudentRow } from "./StudentDetailPanel";
import { StudentTableHeader } from "./StudentTableHeader";
import { StudentTableRow } from "./StudentTableRow";
import { TeacherStudentTableSkeleton } from "../TeacherDashboardSkeleton";
import { useI18n } from "@/i18n";

interface StudentTableViewProps {
  students: StudentRow[];
  distinctCourses: string[];
  isLoading: boolean;
  onViewStudent: (student: StudentRow) => void;
  viewingStudentId: string | null;
}

export function StudentTableView({
  students,
  distinctCourses,
  isLoading,
  onViewStudent,
  viewingStudentId,
}: StudentTableViewProps) {
  const { t } = useI18n();

  // Filter & Search states
  const [activeTab, setActiveTab] = useState<string>("All");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showFilterBar, setShowFilterBar] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourseFilter, setSelectedCourseFilter] = useState("all");
  const [performanceFilter, setPerformanceFilter] = useState<"all" | "high" | "average" | "risk">("all");
  const [sortBy, setSortBy] = useState<"name" | "progress-desc" | "progress-asc" | "recent">("name");

  // Dynamic Tabs definition
  const atRiskCount = useMemo(
    () => students.filter((s) => s.progress < 50 || s.category === "At Risk").length,
    [students]
  );

  const tabs = useMemo(() => {
    const list = [{ label: `All Students (${students.length})`, key: "All" }];
    distinctCourses.forEach((c) => {
      const count = students.filter((s) => s.course === c).length;
      list.push({ label: `${c} (${count})`, key: c });
    });
    list.push({ label: `At Risk (${atRiskCount})`, key: "At Risk" });
    return list;
  }, [students, distinctCourses, atRiskCount]);

  // Multi-tier filtering & sorting
  const filtered = useMemo(() => {
    return students
      .filter((s) => {
        // Tab Filter
        if (activeTab === "At Risk") {
          if (s.progress >= 50 && s.category !== "At Risk") return false;
        } else if (activeTab !== "All") {
          if (s.course !== activeTab) return false;
        }

        // Search Filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesName = s.name.toLowerCase().includes(q);
          const matchesCourse = s.course.toLowerCase().includes(q);
          if (!matchesName && !matchesCourse) return false;
        }

        // Course Dropdown Filter
        if (selectedCourseFilter !== "all") {
          if (s.course !== selectedCourseFilter) return false;
        }

        // Performance Filter
        if (performanceFilter === "high" && s.progress < 80) return false;
        if (performanceFilter === "average" && (s.progress < 50 || s.progress >= 80)) return false;
        if (performanceFilter === "risk" && s.progress >= 50) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "name") return a.name.localeCompare(b.name);
        if (sortBy === "progress-desc") return b.progress - a.progress;
        if (sortBy === "progress-asc") return a.progress - b.progress;
        return 0;
      });
  }, [students, activeTab, searchQuery, selectedCourseFilter, performanceFilter, sortBy]);

  // Toggle selection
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

  // CSV Export handler
  const handleExportCSV = (studentsToExport: StudentRow[]) => {
    if (!studentsToExport || studentsToExport.length === 0) {
      toast.error("No student data available to export.");
      return;
    }

    const headers = [
      "Student ID",
      "Student Name",
      "Course",
      "Progress (%)",
      "Attendance",
      "Grade",
      "Last Activity",
    ];

    const rows = studentsToExport.map((s) => [
      `"${s.id}"`,
      `"${s.name.replace(/"/g, '""')}"`,
      `"${s.course.replace(/"/g, '""')}"`,
      `"${s.progress}%"`,
      `"${s.attendance}"`,
      `"${s.grade}"`,
      `"${s.lastActivity}"`,
    ]);

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `students_export_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success(`Exported ${studentsToExport.length} student(s) to CSV successfully.`);
  };

  const isAnyFilterActive =
    searchQuery.trim() !== "" ||
    selectedCourseFilter !== "all" ||
    performanceFilter !== "all" ||
    sortBy !== "name";

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCourseFilter("all");
    setPerformanceFilter("all");
    setSortBy("name");
  };

  return (
    <div className="space-y-6 w-full">
      {/* Action Buttons Toolbar (Filter toggle & Export) */}
      <div className="flex justify-end gap-2 flex-wrap items-center">
        <button
          type="button"
          onClick={() => setShowFilterBar((prev) => !prev)}
          className={`flex items-center gap-1.5 px-3.5 py-2 border rounded-lg text-xs font-bold transition-colors cursor-pointer ${
            showFilterBar || isAnyFilterActive
              ? "bg-[#30402C] text-white border-[#30402C]"
              : "bg-white border-[#D8D8CC] text-[#38452E] hover:bg-gray-50"
          }`}
        >
          <Filter className="w-3.5 h-3.5" />
          {t("students.filter")}
          {isAnyFilterActive && (
            <span className="w-2 h-2 rounded-full bg-[#D9A441] inline-block ml-0.5" />
          )}
        </button>
        <button
          type="button"
          onClick={() => {
            const exportList =
              selectedIds.length > 0
                ? filtered.filter((s) => selectedIds.includes(s.id))
                : filtered;
            handleExportCSV(exportList);
          }}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-lg hover:bg-gray-50 transition-colors cursor-pointer shadow-xs"
        >
          <Download className="w-3.5 h-3.5" />
          {selectedIds.length > 0
            ? `Export Selected (${selectedIds.length})`
            : t("students.exportCsv")}
        </button>
      </div>

      {/* Expandable Filter Toolbar */}
      {showFilterBar && (
        <div className="bg-white border border-[#E8E6DC] rounded-xl p-4 shadow-xs space-y-3 animate-fadeIn">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#77796E] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name or course..."
                className="w-full pl-8 pr-3 py-2 border border-[#E8E6DC] rounded-lg text-xs bg-white text-[#292907] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Course Filter Dropdown */}
            <div>
              <select
                value={selectedCourseFilter}
                onChange={(e) => setSelectedCourseFilter(e.target.value)}
                className="w-full px-3 py-2 border border-[#E8E6DC] rounded-lg text-xs bg-white text-[#292907] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
              >
                <option value="all">All Courses</option>
                {distinctCourses.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Performance Range */}
            <div>
              <select
                value={performanceFilter}
                onChange={(e) => setPerformanceFilter(e.target.value as typeof performanceFilter)}
                className="w-full px-3 py-2 border border-[#E8E6DC] rounded-lg text-xs bg-white text-[#292907] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
              >
                <option value="all">All Progress Levels</option>
                <option value="high">Top Performers (≥80%)</option>
                <option value="average">In Progress (50-79%)</option>
                <option value="risk">At Risk (&lt;50%)</option>
              </select>
            </div>

            {/* Sort Options */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="w-full px-3 py-2 border border-[#E8E6DC] rounded-lg text-xs bg-white text-[#292907] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
              >
                <option value="name">Sort: Name (A-Z)</option>
                <option value="progress-desc">Sort: Progress (High to Low)</option>
                <option value="progress-asc">Sort: Progress (Low to High)</option>
              </select>
            </div>
          </div>

          {isAnyFilterActive && (
            <div className="flex items-center justify-between pt-2 border-t border-[#F2F1EA] text-xs">
              <span className="text-[#77796E]">
                Showing <b className="text-[#292907]">{filtered.length}</b> of {students.length} students
              </span>
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs text-[#A33A2C] hover:underline font-semibold cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      )}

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

      {/* Batch Selection Action Bar */}
      {selectedIds.length > 0 && (
        <div className="bg-[#FAF9F3] border border-[#D9A441]/40 rounded-xl px-4 py-2.5 flex items-center justify-between gap-3 text-xs animate-fadeIn shadow-xs">
          <div className="flex items-center gap-2 text-[#292907] font-bold">
            <CheckSquare className="w-4 h-4 text-[#30402C]" />
            <span>
              {selectedIds.length} {selectedIds.length === 1 ? "student" : "students"} selected
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const selected = filtered.filter((s) => selectedIds.includes(s.id));
                handleExportCSV(selected);
              }}
              className="px-3 py-1.5 bg-[#30402C] text-white rounded-lg font-bold text-xs hover:bg-[#40572D] transition-colors cursor-pointer flex items-center gap-1"
            >
              <Download className="w-3 h-3" />
              Export Selected CSV ({selectedIds.length})
            </button>
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="px-3 py-1.5 bg-white border border-[#D8D8CC] text-[#38452E] rounded-lg font-bold text-xs hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Deselect All
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      {isLoading ? (
        <TeacherStudentTableSkeleton rows={6} />
      ) : (
        <div className="bg-white border border-[#E8E6DC] rounded-2xl overflow-x-auto shadow-xs">
          <table className="w-full text-left border-collapse text-xs">
            <StudentTableHeader
              allSelected={
                selectedIds.length === filtered.length && filtered.length > 0
              }
              onToggleSelectAll={toggleSelectAll}
            />
            <tbody className="divide-y divide-[#EFEEE7]">
              {filtered.length > 0 ? (
                filtered.map((row) => (
                  <StudentTableRow
                    key={row.id}
                    row={row}
                    isSelected={selectedIds.includes(row.id)}
                    isViewing={viewingStudentId === row.id}
                    onToggleSelect={toggleSelect}
                    onViewStudent={onViewStudent}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-xs text-[#77796E]">
                    No students found matching your filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
