"use client";

import React, { useState } from "react";
import { X, Loader2, FileText } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { TeacherSubmission, TeacherAssignment } from "@/types/teacher";
import { GradeSubmissionModal } from "./GradeSubmissionModal";
import { timeAgo } from "@/lib/utils/teacherUtils";
import { useI18n } from "@/i18n";

interface AssignmentGradingModalProps {
  assignment: TeacherAssignment;
  submissions: TeacherSubmission[];
  submissionsLoading: boolean;
  onClose: () => void;
  onGradeSubmission: (submissionId: string, score: number, feedback: string) => Promise<void>;
}

export function AssignmentGradingModal({
  assignment,
  submissions,
  submissionsLoading,
  onClose,
  onGradeSubmission,
}: AssignmentGradingModalProps) {
  const [selectedSubmission, setSelectedSubmission] = useState<TeacherSubmission | null>(null);
  const { t } = useI18n();

  return (
    <>
      <ModalPortal onClose={onClose}>
        <div className="bg-white rounded-3xl shadow-2xl border border-[#E0E2D7] w-full max-w-2xl overflow-hidden animate-scaleUp max-h-[85vh] flex flex-col">
          {/* Header */}
          <div className="px-6 py-4 border-b border-[#EFEEE7] flex items-center justify-between bg-[#FAFAF6] shrink-0">
            <div>
              <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
                {t("assignments.submissionsGrading")}
              </span>
              <h2 className="text-base font-bold font-bricolage text-[#292907] truncate max-w-md">
                {assignment.title}
              </h2>
            </div>
            <button
              type="button"
              className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-[#292907] hover:bg-black/5 transition-colors cursor-pointer"
              onClick={onClose}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto">
            {submissionsLoading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="w-6 h-6 animate-spin text-[#30402C]" />
              </div>
            ) : submissions.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#77796E]">
                {t("assignments.noSubmissions")}
              </div>
            ) : (
              <div className="divide-y divide-[#EFEEE7]">
                {submissions.map((s) => (
                  <div
                    key={s.id}
                    className="p-4 sm:p-5 flex items-start justify-between gap-4 hover:bg-[#FAF9F3] transition-colors"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span className="w-9 h-9 rounded-full bg-[#526B43] text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {(s.studentName || "Student")
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}
                      </span>
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <b className="text-xs text-[#292907] font-bold">{s.studentName}</b>
                          {timeAgo(s.submittedAt) && (
                            <>
                              <span className="text-[10px] text-[#A1A397]">
                                {t("assignments.submitted", { t: timeAgo(s.submittedAt) })}
                              </span>
                              {s.isLate && (
                                <span className="px-1.5 py-0.5 rounded-full bg-[#F6E9C6] text-[#916818] text-[10px] font-bold">
                                  {t("assignments.late")}
                                </span>
                              )}
                            </>
                          )}
                          {s.status === "graded" && s.score !== undefined && (
                            <span className="px-1.5 py-0.5 rounded-full bg-[#E0ECD7] text-[#477337] text-[10px] font-bold">
                              {t("assignments.gradedChip", { s: s.score })}
                            </span>
                          )}
                        </div>
                        {s.textBody && (
                          <p className="text-xs text-[#565950] line-clamp-2 italic font-serif">
                            {s.textBody}
                          </p>
                        )}
                        {!s.textBody && s.fileName && (
                          <span className="inline-flex items-center gap-1.5 text-xs text-[#565950]">
                            <FileText className="w-3.5 h-3.5 shrink-0" />
                            {s.fileName}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="px-4 py-2 bg-[#283C25] text-white text-xs font-bold rounded-xl hover:bg-[#385233] transition-colors cursor-pointer shrink-0 shadow-2xs"
                      onClick={() => setSelectedSubmission(s)}
                    >
                      Grade
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </ModalPortal>

      {selectedSubmission && (
        <GradeSubmissionModal
          submission={selectedSubmission}
          assignmentTitle={assignment.title}
          onClose={() => setSelectedSubmission(null)}
          onSubmitGrade={async (subId, score, feedback) => {
            await onGradeSubmission(subId, score, feedback);
            setSelectedSubmission(null);
          }}
        />
      )}
    </>
  );
}
