"use client";

import React from "react";
import { Award, ExternalLink } from "lucide-react";
import { Certificate } from "@/lib/api/teacherApi";

interface CertificateRowItemProps {
  cert: Certificate;
  onOpenRevoke: (cert: { id: string; name: string }) => void;
}

export function CertificateRowItem({ cert, onOpenRevoke }: CertificateRowItemProps) {
  return (
    <div className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-[#FAFBF5] transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-[#FAF9F3] border border-[#E8E6DC] flex items-center justify-center shrink-0">
          <Award className="w-5 h-5 text-[#30402C]" />
        </div>
        <div>
          <b className="text-xs text-[#292907] block">
            {cert.studentName || "Student"} — {cert.courseTitle || "Course"}
          </b>
          <span className="text-[10px] text-[#A1A397]">
            Issued {cert.issuedAt ? new Date(cert.issuedAt).toLocaleDateString() : "Recently"} · Code:{" "}
            {cert.certificateNumber || cert.id}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {cert.pdfUrl && (
          <a
            href={cert.pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="px-3 py-1.5 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-md hover:bg-gray-50 transition-colors inline-flex items-center gap-1"
          >
            <ExternalLink className="w-3 h-3" />
            PDF
          </a>
        )}
        {!cert.isRevoked && (
          <button
            type="button"
            className="px-3 py-1.5 bg-white border border-[#F0C8C0] text-[#A33A2C] font-bold text-xs rounded-md hover:bg-[#FDF3F1] transition-colors cursor-pointer"
            onClick={() =>
              onOpenRevoke({
                id: cert.id,
                name: `${cert.studentName || "Student"}'s certificate`,
              })
            }
          >
            Revoke
          </button>
        )}
      </div>
    </div>
  );
}
