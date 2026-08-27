"use client";

import React from "react";
import { Award, ExternalLink, Eye } from "lucide-react";
import { Certificate } from "@/types/teacher";
import { useI18n } from "@/i18n";

interface CertificateRowItemProps {
  cert: Certificate;
  onOpenPreview: (cert: Certificate) => void;
  onOpenRevoke: (cert: { id: string; name: string }) => void;
}

export function CertificateRowItem({
  cert,
  onOpenPreview,
  onOpenRevoke,
}: CertificateRowItemProps) {
  const { t } = useI18n();
  return (
    <div className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-[#FAFBF5] transition-colors">
      <div
        className="flex items-center gap-3 cursor-pointer group flex-1 min-w-0"
        onClick={() => onOpenPreview(cert)}
      >
        <div className="w-9 h-9 rounded-lg bg-[#FAF9F3] border border-[#E8E6DC] group-hover:border-[#D9A441] flex items-center justify-center shrink-0 transition-colors">
          <Award className="w-5 h-5 text-[#30402C] group-hover:text-[#D9A441] transition-colors" />
        </div>
        <div className="min-w-0">
          <b className="text-xs text-[#292907] block truncate group-hover:text-[#30402C] transition-colors">
            {cert.studentName || t("certificates.fallbackStudent")} — {cert.courseTitle || t("certificates.fallbackCourse")}
          </b>
          <span className="text-[10px] text-[#A1A397] block truncate">
            {t("certificates.issuedOn", { date: cert.issuedAt ? new Date(cert.issuedAt).toLocaleDateString() : t("certificates.fallbackRecently") })} · {t("certificates.code", { code: cert.certificateNumber || cert.id })}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => onOpenPreview(cert)}
          className="px-3 py-1.5 bg-[#FAF9F3] border border-[#D9A441]/50 text-[#5A1807] font-bold text-xs rounded-md hover:bg-[#F6E9C6] transition-colors flex items-center gap-1 cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          {t("certificates.view")}
        </button>

        {cert.pdfUrl && (
          <a
            href={cert.pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="px-3 py-1.5 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-md hover:bg-gray-50 transition-colors inline-flex items-center gap-1"
          >
            <ExternalLink className="w-3 h-3" />
            {t("certificates.pdf")}
          </a>
        )}

        {!cert.isRevoked && (
          <button
            type="button"
            className="px-3 py-1.5 bg-white border border-[#F0C8C0] text-[#A33A2C] font-bold text-xs rounded-md hover:bg-[#FDF3F1] transition-colors cursor-pointer"
            onClick={() =>
              onOpenRevoke({
                id: cert.id,
                name: `${cert.studentName || t("certificates.fallbackStudent")}'s certificate`,
              })
            }
          >
            {t("certificates.revoke")}
          </button>
        )}
      </div>
    </div>
  );
}

