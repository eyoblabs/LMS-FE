"use client";

import React, { useEffect, useState } from "react";
import { UserCheck, Search, RefreshCw, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { useGemgamiTeachersStore } from "@/stores/gemgami/useGemgamiTeachersStore";
import { TeacherApplicant } from "@/types/gemgami/teachers";
import { TeacherApplicantCard } from "@/components/dashboard/gemgami/teachers/TeacherApplicantCard";
import { TeacherRejectModal } from "@/components/dashboard/gemgami/teachers/TeacherRejectModal";
import { useI18n } from "@/i18n";

export default function GemgamiTeachersPage() {
  const { t } = useI18n();
  const {
    applicants,
    isLoading,
    isActionLoading,
    searchQuery,
    setSearchQuery,
    fetchApplicants,
    approveTeacher,
    rejectTeacher,
  } = useGemgamiTeachersStore();

  const [rejectingApplicant, setRejectingApplicant] = useState<TeacherApplicant | null>(null);

  useEffect(() => {
    fetchApplicants();
  }, [fetchApplicants]);

  const handleApprove = async (applicant: TeacherApplicant) => {
    const success = await approveTeacher(applicant.id);
    if (success) {
      toast.success(t("gemgamiTeachers.approveSuccess"));
    } else {
      toast.error(t("gemgamiTeachers.actionFailed"));
    }
  };

  const handleConfirmReject = async (reason: string) => {
    if (!rejectingApplicant) return;
    const success = await rejectTeacher(rejectingApplicant.id, reason);
    if (success) {
      toast.success(t("gemgamiTeachers.rejectSuccess"));
    } else {
      toast.error(t("gemgamiTeachers.actionFailed"));
    }
    setRejectingApplicant(null);
  };

  const filteredApplicants = applicants.filter((a) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      a.name.toLowerCase().includes(q) ||
      a.email.toLowerCase().includes(q) ||
      (a.ordinationTitle && a.ordinationTitle.toLowerCase().includes(q))
    );
  });

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] text-[#30402C] dark:text-[#D9A441]">
              <UserCheck className="w-5 h-5" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiTeachers.pageTitle")}
            </h1>
          </div>
          <p className="text-xs text-[#77796E] dark:text-[#A8AB9D]">
            {t("gemgamiTeachers.pageSubtitle")}
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchApplicants()}
          disabled={isLoading}
          className="self-start sm:self-auto px-3.5 py-2 text-xs font-semibold rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#FAF9F5] dark:bg-[#202B1E] text-[#292907] dark:text-[#ECE9DD] flex items-center gap-1.5 hover:bg-white dark:hover:bg-[#1A2318] transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
          {t("gemgamiTeachers.refreshBtn")}
        </button>
      </div>

      {/* Filter / Search Bar */}
      <div className="flex items-center gap-3 p-3 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#77796E] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("gemgamiTeachers.searchPlaceholder")}
            className="w-full pl-9 pr-4 py-1.5 text-xs rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-transparent focus:border-[#30402C] dark:focus:border-[#D9A441] text-[#292907] dark:text-[#ECE9DD] outline-none"
          />
        </div>
        <span className="text-xs font-bold text-[#77796E] px-2 whitespace-nowrap">
          {t("gemgamiTeachers.applicantsCount", { count: filteredApplicants.length })}
        </span>
      </div>

      {/* Grid or Empty State */}
      {filteredApplicants.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredApplicants.map((applicant) => (
            <TeacherApplicantCard
              key={applicant.id}
              applicant={applicant}
              isActionLoading={isActionLoading}
              onApprove={handleApprove}
              onReject={(app) => setRejectingApplicant(app)}
            />
          ))}
        </div>
      ) : (
        <div className="p-12 text-center rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] space-y-3">
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-base text-[#292907] dark:text-[#ECE9DD]">
            {t("gemgamiTeachers.emptyState")}
          </h3>
          <p className="text-xs text-[#77796E] dark:text-[#A8AB9D] max-w-sm mx-auto">
            {t("gemgamiTeachers.pageSubtitle")}
          </p>
        </div>
      )}

      {/* Reject Modal */}
      <TeacherRejectModal
        applicant={rejectingApplicant}
        isOpen={Boolean(rejectingApplicant)}
        isSubmitting={isActionLoading}
        onClose={() => setRejectingApplicant(null)}
        onConfirm={handleConfirmReject}
      />
    </div>
  );
}
