"use client";

import React, { useState } from "react";
import { Filter, Download } from "lucide-react";

interface StudentRow {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  course: string;
  progress: number;
  attendance: string;
  grade: string;
  lastActivity: string;
  category: "All" | "Qene Composition" | "Ge'ez Language L1" | "At Risk";
}

const studentsData: StudentRow[] = [
  {
    id: "st-1",
    name: "Yonas Tesfaye",
    initials: "YT",
    avatarBg: "bg-[#293728] text-white",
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
    avatarBg: "bg-[#2E4A43] text-white",
    course: "Ge’ez Language L1",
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
    avatarBg: "bg-[#5B6239] text-white",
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
    avatarBg: "bg-[#8A5F32] text-white",
    course: "Ge’ez Language L1",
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
    avatarBg: "bg-[#4D554D] text-white",
    course: "Qene Composition",
    progress: 28,
    attendance: "55%",
    grade: "D",
    lastActivity: "1 week ago",
    category: "At Risk",
  },
];

export function TeacherStudentManagementView() {
  const [activeTab, setActiveTab] = useState<
    "All" | "Qene Composition" | "Ge'ez Language L1" | "At Risk"
  >("All");

  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleSelectAll = () => {
    if (selectedIds.length === studentsData.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(studentsData.map((s) => s.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const filteredStudents = studentsData.filter((s) => {
    if (activeTab === "All") return true;
    if (activeTab === "Qene Composition") return s.course === "Qene Composition";
    if (activeTab === "Ge'ez Language L1") return s.course === "Ge’ez Language L1";
    if (activeTab === "At Risk") return s.category === "At Risk";
    return true;
  });

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER SECTION MATCHING FIGMA SCREENSHOT 4 */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            Student Management
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            Monitor progress, attendance, and grades for every enrolled student.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <Filter className="w-3.5 h-3.5" />
            Filter
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>
      </section>

      {/* TABS */}
      <div className="border-b border-[#E8E6DC] flex gap-6 text-xs font-semibold">
        {[
          { label: "All Students (661)", key: "All" },
          { label: "Qene Composition (214)", key: "Qene Composition" },
          { label: "Ge’ez Language L1 (389)", key: "Ge'ez Language L1" },
          { label: "At Risk (23)", key: "At Risk" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`pb-3 transition-colors cursor-pointer ${
              activeTab === tab.key
                ? "border-b-2 border-[#30402C] text-[#292907] font-bold"
                : "text-[#77796E] hover:text-[#292907]"
            }`}
            onClick={() => setActiveTab(tab.key as any)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TABLE MATCHING FIGMA SCREENSHOT 4 */}
      <div className="bg-white border border-[#E8E6DC] rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E8E6DC] bg-[#FAF9F3] text-[10px] font-bold text-[#77796E] uppercase tracking-wider">
              <th className="py-3 px-4 w-10">
                <input
                  type="checkbox"
                  checked={selectedIds.length === studentsData.length}
                  onChange={toggleSelectAll}
                  className="rounded border-gray-300 accent-[#30402C] cursor-pointer"
                />
              </th>
              <th className="py-3 px-4">STUDENT</th>
              <th className="py-3 px-4">COURSE</th>
              <th className="py-3 px-4">PROGRESS</th>
              <th className="py-3 px-4">ATTENDANCE</th>
              <th className="py-3 px-4">GRADE</th>
              <th className="py-3 px-4">LAST ACTIVITY</th>
              <th className="py-3 px-4 text-right">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFEEE7]">
            {filteredStudents.map((row) => (
              <tr key={row.id} className="hover:bg-[#FAFBF5] transition-colors">
                <td className="py-3.5 px-4">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(row.id)}
                    onChange={() => toggleSelect(row.id)}
                    className="rounded border-gray-300 accent-[#30402C] cursor-pointer"
                  />
                </td>
                <td className="py-3.5 px-4 font-semibold text-[#292907]">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-7 h-7 rounded-full ${row.avatarBg} text-[10px] font-bold flex items-center justify-center shrink-0`}
                    >
                      {row.initials}
                    </span>
                    <span>{row.name}</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-[#606356] font-medium">{row.course}</td>
                <td className="py-3.5 px-4 w-44">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-[#EBEAE4] h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          row.progress < 40 ? "bg-[#C53B34]" : "bg-[#D9A441]"
                        }`}
                        style={{ width: `${row.progress}%` }}
                      />
                    </div>
                    <span className="text-[11px] text-[#77796E] font-medium w-8 text-right">
                      {row.progress}%
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-[#292907] font-semibold">{row.attendance}</td>
                <td className="py-3.5 px-4 font-bold text-[#292907]">{row.grade}</td>
                <td className="py-3.5 px-4 text-[#77796E]">{row.lastActivity}</td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    type="button"
                    className="px-4 py-1.5 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
