"use client";

import React, { useState } from "react";
import { AdmissionsTableRow } from "./AdmissionsTableRow";
import { AdmissionApplication, ApplicationStatus } from "@/types/admin/admissions";
import { ChevronLeft, ChevronRight, Inbox } from "lucide-react";

interface AdmissionsTableProps {
  applications: AdmissionApplication[];
  onSelect: (app: AdmissionApplication) => void;
  onQuickStatusChange: (id: string, status: ApplicationStatus) => void;
}

export function AdmissionsTable({ applications, onSelect, onQuickStatusChange }: AdmissionsTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const totalPages = Math.ceil(applications.length / pageSize) || 1;
  const paginated = applications.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  if (applications.length === 0) {
    return (
      <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] p-12 text-center shadow-sm">
        <Inbox className="w-10 h-10 mx-auto text-[#7E8272]/50 mb-3" />
        <h3 className="text-sm font-semibold text-[#292907] dark:text-[#ECE9DD]">No Applications Found</h3>
        <p className="text-xs text-[#7E8272] dark:text-[#A6A89B] mt-1">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase tracking-wider">
              <th className="py-3 px-4">Applicant</th>
              <th className="py-3 px-4">Target Program</th>
              <th className="py-3 px-4">Documents</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((app) => (
              <AdmissionsTableRow
                key={app.id}
                application={app}
                onSelect={onSelect}
                onQuickStatusChange={onQuickStatusChange}
              />
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between px-4 py-3 border-t border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#7E8272] dark:text-[#A6A89B]">
        <span>
          Showing {(currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, applications.length)} of {applications.length} applications
        </span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1 rounded border border-[#E8E6DC] dark:border-[#2A2F22] disabled:opacity-40 hover:bg-[#F0EEE6] dark:hover:bg-[#20271C]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-2 font-medium text-[#292907] dark:text-[#ECE9DD]">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-1 rounded border border-[#E8E6DC] dark:border-[#2A2F22] disabled:opacity-40 hover:bg-[#F0EEE6] dark:hover:bg-[#20271C]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
