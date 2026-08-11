"use client";

import React, { useState } from "react";
import { TeacherModal } from "@/data/data";

interface TeacherAssignmentsViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

interface AssignmentRow {
  id: string;
  studentName: string;
  initials: string;
  avatarBg: string;
  assignmentTitle: string;
  courseName: string;
  type: string;
  submitted: string;
  status: "Pending" | "Graded – A" | "Returned";
}

const initialAssignments: AssignmentRow[] = [
  {
    id: "as-1",
    studentName: "Bereket Assefa",
    initials: "BA",
    avatarBg: "bg-[#4D5D44] text-white",
    assignmentTitle: "Qene Meter Analysis",
    courseName: "Qene Composition",
    type: "Written",
    submitted: "2 hours ago",
    status: "Pending",
  },
  {
    id: "as-2",
    studentName: "Hiwot Girma",
    initials: "HG",
    avatarBg: "bg-[#966635] text-white",
    assignmentTitle: "Recite a Classical Qene",
    courseName: "Qene Composition",
    type: "Audio Submission",
    submitted: "5 hours ago",
    status: "Pending",
  },
  {
    id: "as-3",
    studentName: "Selamawit Fikru",
    initials: "SF",
    avatarBg: "bg-[#3A565C] text-white",
    assignmentTitle: "Ge’ez Alphabet Practice",
    courseName: "Ge’ez Language L1",
    type: "File Upload",
    submitted: "Yesterday",
    status: "Pending",
  },
  {
    id: "as-4",
    studentName: "Yonas Tesfaye",
    initials: "YT",
    avatarBg: "bg-[#3F4225] text-white",
    assignmentTitle: "Oral Examination — Round 2",
    courseName: "Qene Composition",
    type: "Oral Exam",
    submitted: "2 days ago",
    status: "Graded – A",
  },
];

export function TeacherAssignmentsView({ onOpenModal }: TeacherAssignmentsViewProps) {
  const [activeTab, setActiveTab] = useState<"Pending" | "Graded" | "Returned">("Pending");
  const [activeFilter, setActiveFilter] = useState<string>("All courses");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filterChips = ["All courses", "Written", "Audio", "File Upload", "Practical"];

  const toggleSelectAll = () => {
    if (selectedIds.length === initialAssignments.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(initialAssignments.map((a) => a.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER SECTION MATCHING FIGMA SCREENSHOT 2 */}
      <section className="mb-2">
        <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
          Assignments
        </h1>
        <p className="text-xs text-[#77796E] mt-1">
          Review and grade submissions across all your courses.
        </p>
      </section>

      {/* TOP TABS */}
      <div className="border-b border-[#E8E6DC] flex gap-6 text-xs font-semibold">
        {[
          { label: "Pending (7)", key: "Pending" },
          { label: "Graded", key: "Graded" },
          { label: "Returned", key: "Returned" },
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

      {/* FILTER CHIPS */}
      <div className="flex flex-wrap gap-2 text-xs">
        {filterChips.map((chip) => (
          <button
            key={chip}
            type="button"
            className={`px-3.5 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
              activeFilter === chip
                ? "bg-[#EAE5CE] text-[#332A0F] font-bold border border-[#D9D1B2]"
                : "bg-white border border-[#E8E6DC] text-[#606356] hover:bg-gray-50"
            }`}
            onClick={() => setActiveFilter(chip)}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* ASSIGNMENTS TABLE MATCHING FIGMA SCREENSHOT 2 */}
      <div className="bg-white border border-[#E8E6DC] rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E8E6DC] bg-[#FAF9F3] text-[10px] font-bold text-[#77796E] uppercase tracking-wider">
              <th className="py-3 px-4 w-10">
                <input
                  type="checkbox"
                  checked={selectedIds.length === initialAssignments.length}
                  onChange={toggleSelectAll}
                  className="rounded border-gray-300 accent-[#30402C] cursor-pointer"
                />
              </th>
              <th className="py-3 px-4">STUDENT</th>
              <th className="py-3 px-4">ASSIGNMENT</th>
              <th className="py-3 px-4">COURSE</th>
              <th className="py-3 px-4">TYPE</th>
              <th className="py-3 px-4">SUBMITTED</th>
              <th className="py-3 px-4">STATUS</th>
              <th className="py-3 px-4 text-right">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFEEE7]">
            {initialAssignments.map((row) => (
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
                    <span>{row.studentName}</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 font-bold text-[#292907]">{row.assignmentTitle}</td>
                <td className="py-3.5 px-4 text-[#606356]">{row.courseName}</td>
                <td className="py-3.5 px-4 text-[#606356]">{row.type}</td>
                <td className="py-3.5 px-4 text-[#77796E]">{row.submitted}</td>
                <td className="py-3.5 px-4">
                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full inline-block ${
                      row.status === "Pending"
                        ? "bg-[#F6E9C6] text-[#916818]"
                        : "bg-[#E0ECD7] text-[#477337]"
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right">
                  {row.status === "Pending" ? (
                    <button
                      type="button"
                      className="px-4 py-1.5 bg-[#30402C] text-white font-bold text-xs rounded-md hover:bg-[#42563A] transition-colors cursor-pointer"
                      onClick={() => onOpenModal?.("error")}
                    >
                      Grade
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="px-4 py-1.5 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      View
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
