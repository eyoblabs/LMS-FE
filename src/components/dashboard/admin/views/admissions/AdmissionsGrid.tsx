"use client";

import React from "react";
import { FileCheck, Mail, Phone, Eye } from "lucide-react";
import { AdmissionApplication } from "@/types/admin/admissions";
import { useI18n, formatNumber } from "@/i18n";
import { APPLICATION_STATUS_KEY } from "./AdmissionsTableRow";

interface AdmissionsGridProps {
  applications: AdmissionApplication[];
  onSelect: (app: AdmissionApplication) => void;
}

export function AdmissionsGrid({ applications, onSelect }: AdmissionsGridProps) {
  const { t, language } = useI18n();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {applications.map((app) => (
        <div
          key={app.id}
          className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
        >
          <div>
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-[#30402C]/10 dark:bg-[#30402C]/30 text-[#30402C] dark:text-[#D9A441] font-bold text-sm flex items-center justify-center">
                  {app.studentName.charAt(0)}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#292907] dark:text-[#ECE9DD]">
                    {app.studentName}
                  </h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-[#D9A441]/15 text-[#D9A441]">
                    {t(APPLICATION_STATUS_KEY[app.status])}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-[#7E8272] dark:text-[#A6A89B] border-t border-[#E8E6DC]/60 dark:border-[#2A2F22]/60 pt-3">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#556B3A]" />
                <span className="truncate">{app.studentEmail}</span>
              </div>
              {app.studentPhone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#556B3A]" />
                  <span>{app.studentPhone}</span>
                </div>
              )}
              <div className="font-medium text-[#292907] dark:text-[#ECE9DD] pt-1">
                {app.programName}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E8E6DC]/60 dark:border-[#2A2F22]/60 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-[#7E8272]">
              <FileCheck className="w-3.5 h-3.5 text-[#40572D]" />
              <span>{t("adminAdmissions.docCount", { n: formatNumber(app.documents.length, language) })}</span>
            </div>
            <button
              onClick={() => onSelect(app)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#30402C] text-white text-xs font-medium hover:bg-[#40572D] transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{t("adminCommon.inspect")}</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
