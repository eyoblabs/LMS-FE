"use client";

import React from "react";
import { Eye, FileCheck, CheckCircle2, XCircle, Clock } from "lucide-react";
import { AdmissionApplication, ApplicationStatus } from "@/types/admin/admissions";
import { useI18n, formatNumber, type TranslationKey } from "@/i18n";

export const APPLICATION_STATUS_KEY: Record<ApplicationStatus, TranslationKey> = {
  PENDING: "adminStatus.pending",
  UNDER_REVIEW: "adminStatus.underReview",
  APPROVED: "adminStatus.approved",
  REJECTED: "adminStatus.rejected",
};

interface AdmissionsTableRowProps {
  application: AdmissionApplication;
  onSelect: (app: AdmissionApplication) => void;
  onQuickStatusChange: (id: string, status: ApplicationStatus) => void;
}

export function AdmissionsTableRow({ application, onSelect, onQuickStatusChange }: AdmissionsTableRowProps) {
  const { t, language } = useI18n();

  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case "APPROVED":
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#40572D]/10 text-[#40572D] dark:text-[#6E8F4E]"><CheckCircle2 className="w-3 h-3" /> {t(APPLICATION_STATUS_KEY.APPROVED)}</span>;
      case "UNDER_REVIEW":
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400"><Clock className="w-3 h-3" /> {t(APPLICATION_STATUS_KEY.UNDER_REVIEW)}</span>;
      case "REJECTED":
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400"><XCircle className="w-3 h-3" /> {t(APPLICATION_STATUS_KEY.REJECTED)}</span>;
      default:
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#D9A441]/10 text-[#D9A441]"><Clock className="w-3 h-3" /> {t(APPLICATION_STATUS_KEY.PENDING)}</span>;
    }
  };

  return (
    <tr className="hover:bg-[#F8F7F0]/60 dark:hover:bg-[#151912]/60 transition-colors border-b border-[#E8E6DC]/60 dark:border-[#2A2F22]/60 last:border-0">
      <td className="py-3 px-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#30402C]/10 dark:bg-[#30402C]/30 text-[#30402C] dark:text-[#D9A441] font-bold text-xs flex items-center justify-center">
            {application.studentName.charAt(0)}
          </div>
          <div>
            <div className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">
              {application.studentName}
            </div>
            <div className="text-[11px] text-[#7E8272] dark:text-[#A6A89B]">
              {application.studentEmail}
            </div>
          </div>
        </div>
      </td>

      <td className="py-3 px-4">
        <div className="text-xs text-[#292907] dark:text-[#ECE9DD] font-medium">
          {application.programName}
        </div>
        {application.programAmharic && (
          <div className="text-[10px] text-[#7E8272] dark:text-[#A6A89B] font-ethiopic">
            {application.programAmharic}
          </div>
        )}
      </td>

      <td className="py-3 px-4">
        <div className="flex items-center gap-1.5 text-xs text-[#7E8272] dark:text-[#A6A89B]">
          <FileCheck className="w-3.5 h-3.5 text-[#556B3A]" />
          <span>{t("adminAdmissions.verifiedCount", { n: formatNumber(application.documents.length, language) })}</span>
        </div>
      </td>

      <td className="py-3 px-4">
        {getStatusBadge(application.status)}
      </td>

      <td className="py-3 px-4 text-right">
        <div className="flex items-center justify-end gap-1.5">
          <button
            onClick={() => onSelect(application)}
            className="p-1.5 rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] hover:bg-[#F0EEE6] dark:hover:bg-[#20271C] text-[#292907] dark:text-[#ECE9DD] transition-colors"
            title={t("adminAdmissions.inspectDossier")}
            aria-label={t("adminAdmissions.inspectDossier")}
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          {application.status === "PENDING" && (
            <button
              onClick={() => onQuickStatusChange(application.id, "UNDER_REVIEW")}
              className="px-2 py-1 rounded text-[11px] font-medium bg-[#30402C] text-white hover:bg-[#40572D] transition-colors"
            >
              {t("adminAdmissions.startReview")}
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}
