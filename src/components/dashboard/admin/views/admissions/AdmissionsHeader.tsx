"use client";

import React from "react";
import { FileCheck2, RefreshCw, Download, Plus } from "lucide-react";
import { useAdminAdmissionsStore } from "@/stores/admin/useAdminAdmissionsStore";

interface AdmissionsHeaderProps {
  onRefresh: () => void;
  isRefreshing?: boolean;
}

export function AdmissionsHeader({ onRefresh, isRefreshing = false }: AdmissionsHeaderProps) {
  const { applications } = useAdminAdmissionsStore();

  const handleExportCSV = () => {
    const headers = ["ID,Student Name,Email,Program,Status,Created At\n"];
    const rows = applications.map(
      (a) => `"${a.id}","${a.studentName}","${a.studentEmail}","${a.programName}","${a.status}","${a.createdAt}"\n`
    );
    const blob = new Blob([...headers, ...rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `admissions_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#E8E6DC] dark:border-[#2A2F22]">
      <div>
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#D9A441]/15 text-[#D9A441]">
            <FileCheck2 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#292907] dark:text-[#ECE9DD] font-manrope">
              Admissions & Enrollment
            </h1>
            <p className="text-xs text-[#7E8272] dark:text-[#A6A89B] mt-0.5">
              Review applicant dossiers, coordinate entrance exams, and govern student intake.
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-auto">
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] text-xs font-medium text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F0EEE6] dark:hover:bg-[#20271C] transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-[#D9A441]" : ""}`} />
          <span>Refresh</span>
        </button>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] text-xs font-medium text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F0EEE6] dark:hover:bg-[#20271C] transition-colors"
        >
          <Download className="w-3.5 h-3.5 text-[#556B3A]" />
          <span>Export CSV</span>
        </button>
      </div>
    </div>
  );
}
