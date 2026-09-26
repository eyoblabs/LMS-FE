"use client";

import React, { useEffect, useState } from "react";
import { Award, CheckCircle, Clock, XCircle, Search, Calendar } from "lucide-react";
import { useAdminAdmissionsStore } from "@/stores/admin/useAdminAdmissionsStore";
import { AdmissionsSubViewSkeleton } from "./AdmissionsSubViewSkeleton";

export function EntranceExamsView() {
  const { exams, fetchExams, isLoading } = useAdminAdmissionsStore();
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchExams();
  }, [fetchExams]);

  if (isLoading && exams.length === 0) {
    return <AdmissionsSubViewSkeleton />;
  }

  const filtered = exams.filter(
    (e) =>
      e.candidateName.toLowerCase().includes(search.toLowerCase()) ||
      e.candidateEmail.toLowerCase().includes(search.toLowerCase()) ||
      e.examType.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#7E8272] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search exam candidate or subject..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
        <div className="text-xs text-[#7E8272] dark:text-[#A6A89B] font-medium">
          Showing {filtered.length} Scheduled Assessments
        </div>
      </div>

      <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">Candidate</th>
              <th className="py-3 px-4">Subject Exam</th>
              <th className="py-3 px-4">Schedule Date</th>
              <th className="py-3 px-4">Examiner</th>
              <th className="py-3 px-4">Score</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60 text-xs">
            {filtered.map((e) => (
              <tr key={e.id} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                <td className="py-3 px-4 font-semibold text-[#292907] dark:text-[#ECE9DD]">
                  <div>{e.candidateName}</div>
                  <div className="text-[11px] font-normal text-[#7E8272]">{e.candidateEmail}</div>
                </td>
                <td className="py-3 px-4 font-medium text-[#292907] dark:text-[#ECE9DD]">{e.examType}</td>
                <td className="py-3 px-4 text-[#7E8272]">
                  <div className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {new Date(e.scheduledDate).toLocaleDateString()}</div>
                </td>
                <td className="py-3 px-4 text-[#292907] dark:text-[#ECE9DD]">{e.examinerName}</td>
                <td className="py-3 px-4 font-bold text-[#292907] dark:text-[#ECE9DD]">
                  {e.score !== undefined ? `${e.score}%` : "—"}
                </td>
                <td className="py-3 px-4">
                  {e.status === "PASSED" ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#40572D]/10 text-[#40572D]"><CheckCircle className="w-3 h-3" /> Passed</span>
                  ) : e.status === "FAILED" ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-500/10 text-rose-600"><XCircle className="w-3 h-3" /> Failed</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#D9A441]/10 text-[#D9A441]"><Clock className="w-3 h-3" /> Scheduled</span>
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
