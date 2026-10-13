"use client";

import React from "react";
import Image from "next/image";
import { UserCheck, XCircle, Mail, Phone, Calendar, BookOpen } from "lucide-react";
import { TeacherApplicant } from "@/types/gemgami/teachers";
import { useI18n } from "@/i18n";

interface TeacherApplicantCardProps {
  applicant: TeacherApplicant;
  isActionLoading: boolean;
  onApprove: (applicant: TeacherApplicant) => void;
  onReject: (applicant: TeacherApplicant) => void;
}

export function TeacherApplicantCard({
  applicant,
  isActionLoading,
  onApprove,
  onReject,
}: TeacherApplicantCardProps) {
  const { t } = useI18n();

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs flex flex-col justify-between gap-4 transition-all hover:border-[#30402C]/40">
      <div className="space-y-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full overflow-hidden bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-center font-bold text-sm text-[#30402C] dark:text-[#D9A441]">
              {applicant.avatarUrl ? (
                <Image
                  src={applicant.avatarUrl}
                  alt={applicant.name}
                  fill
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <span>{applicant.name.slice(0, 2).toUpperCase()}</span>
              )}
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#292907] dark:text-[#ECE9DD]">
                {applicant.name}
              </h3>
              <p className="text-xs text-[#77796E] dark:text-[#A8AB9D]">
                {applicant.ordinationTitle || "Traditional Scholar"}
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
            {t("gemgamiTeachers.pendingVerification")}
          </span>
        </div>

        {/* Bio */}
        {applicant.bio && (
          <p className="text-xs text-[#292907]/80 dark:text-[#ECE9DD]/80 line-clamp-3 leading-relaxed">
            {applicant.bio}
          </p>
        )}

        {/* Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-[#77796E] dark:text-[#A8AB9D]">
          <div className="flex items-center gap-1.5 truncate">
            <Mail className="w-3.5 h-3.5 text-[#30402C] dark:text-[#D9A441] shrink-0" />
            <span className="truncate">{applicant.email}</span>
          </div>
          {applicant.phone && (
            <div className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#30402C] dark:text-[#D9A441] shrink-0" />
              <span>{applicant.phone}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-[#30402C] dark:text-[#D9A441] shrink-0" />
            <span>Role: Verified Instructor</span>
          </div>
          {applicant.teacherApprovalRequestedAt && (
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#30402C] dark:text-[#D9A441] shrink-0" />
              <span>
                {new Date(applicant.teacherApprovalRequestedAt).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#E8E6DC] dark:border-[#2A2F22]">
        <button
          type="button"
          onClick={() => onReject(applicant)}
          disabled={isActionLoading}
          className="px-3 py-1.5 text-xs font-semibold rounded-xl border border-rose-300 dark:border-rose-900/40 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 flex items-center gap-1 transition-colors"
        >
          <XCircle className="w-3.5 h-3.5" />
          {t("gemgamiTeachers.btnReject")}
        </button>
        <button
          type="button"
          onClick={() => onApprove(applicant)}
          disabled={isActionLoading}
          className="px-3.5 py-1.5 text-xs font-bold rounded-xl bg-[#30402C] hover:bg-[#40572D] text-white flex items-center gap-1.5 transition-colors shadow-xs"
        >
          <UserCheck className="w-3.5 h-3.5" />
          {t("gemgamiTeachers.btnApprove")}
        </button>
      </div>
    </div>
  );
}
