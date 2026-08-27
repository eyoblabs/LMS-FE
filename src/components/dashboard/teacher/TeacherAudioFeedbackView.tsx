"use client";

import React, { useState, useEffect } from "react";
import { X, Loader2, Mic, AlertTriangle, Play, FileAudio } from "lucide-react";
import { TeacherModal } from "@/data/data";
import { useTeacherAudioStore } from "@/stores/teacher";
import { ModalPortal } from "@/components/ui/modal";
import { AudioSubmission } from "@/types/teacher";
import { useI18n } from "@/i18n";

interface TeacherAudioFeedbackViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

const statusStyles: Record<string, string> = {
  pending: "bg-[#F6E9C6] text-[#916818]",
  uploaded: "bg-[#EBEAE4] text-[#6C6C64]",
  under_review: "bg-[#E0ECD7] text-[#477337]",
  graded: "bg-[#E0ECD7] text-[#477337]",
  rejected: "bg-[#F8E3E3] text-[#A33A2C]",
};

export function TeacherAudioFeedbackView({ onOpenModal }: TeacherAudioFeedbackViewProps) {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<"all" | "graded" | "pending">("all");
  const [feedbackFor, setFeedbackFor] = useState<AudioSubmission | null>(null);
  const [grade, setGrade] = useState("");
  const [notes, setNotes] = useState("");
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const {
    assignments,
    submissions,
    isLoading,
    error,
    fetchAssignments,
    fetchSubmissions,
    submitFeedback,
  } = useTeacherAudioStore();

  useEffect(() => {
    fetchAssignments();
    fetchSubmissions();
  }, [fetchAssignments, fetchSubmissions]);

  const filtered = submissions.filter((s) => {
    if (activeTab === "graded") return s.status === "graded";
    if (activeTab === "pending") return s.status !== "graded";
    return true;
  });

  const openFeedback = (submission: AudioSubmission) => {
    setFeedbackFor(submission);
    setGrade(submission.feedback?.grade != null ? String(submission.feedback.grade) : "");
    setNotes(submission.feedback?.notes || "");
    setAudioFile(null);
  };

  const handleSubmit = async () => {
    if (!feedbackFor) return;
    setSaving(true);
    const ok = await submitFeedback({
      submission: feedbackFor.id,
      grade: grade ? Number(grade) : undefined,
      notes: notes || undefined,
      feedbackAudioFile: audioFile || undefined,
    });
    setSaving(false);
    if (ok) {
      setFeedbackFor(null);
    }
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            {t("audioFeedback.title")}
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            {t("audioFeedback.subtitle")}
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold font-bricolage text-[#292907]">{assignments.length}</div>
          <div className="text-[10px] font-bold tracking-wider text-[#77796E] uppercase">{t("audioFeedback.assignmentsLabel")}</div>
        </div>
      </section>

      {error && (
        <div className="flex items-center gap-2 bg-[#F8E3E3] border border-[#F0C8C0] text-[#A33A2C] rounded-xl px-4 py-3 text-xs font-bold">
          <AlertTriangle className="w-4 h-4" />
          {error}
        </div>
      )}

      {/* FILTER TABS */}
      {(() => {
        const tabLabels: Record<string, string> = { all: t("audioFeedback.tabAll"), pending: t("audioFeedback.tabPending"), graded: t("audioFeedback.tabGraded") };
        return (
          <div className="border-b border-[#E8E6DC] flex gap-6 text-xs font-semibold mt-10">
            {(["all", "pending", "graded"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                className={`pb-3 transition-colors cursor-pointer capitalize ${activeTab === tab
                  ? "border-b-2 border-[#30402C] text-[#292907] font-bold"
                  : "text-[#77796E] hover:text-[#292907]"
                  }`}
                onClick={() => setActiveTab(tab)}
              >
                {tabLabels[tab]}
              </button>
            ))}
          </div>
        );
      })()}

      {isLoading && (
        <div className="flex justify-center items-center py-6">
          <div className="h-6 w-6 animate-spin rounded-full border-3 border-[#30402C] border-t-transparent"></div>
        </div>
      )}

      {/* SUBMISSIONS TABLE */}
      <div className="bg-white border border-[#E8E6DC] rounded-xl overflow-hidden">
        <div className="px-4 sm:px-5 py-4 border-b border-[#F2F1EA] flex items-center gap-2">
          <Mic className="w-4 h-4 text-[#30402C]" />
          <h2 className="text-sm font-bold font-bricolage text-[#292907]">{t("audioFeedback.studentSubmissions")}</h2>
        </div>
        {!isLoading && filtered.length === 0 ? (
          <div className="py-12 text-center text-xs text-[#77796E]">
            {t("audioFeedback.emptyState")}
          </div>
        ) : (
          <div className="divide-y divide-[#F2F1EA]">
            {filtered.map((sub) => (
              <div key={sub.id} className="px-4 sm:px-5 py-3.5 flex items-center gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-[#FAF9F3] border border-[#E8E6DC] flex items-center justify-center shrink-0">
                  <FileAudio className="w-4 h-4 text-[#30402C]" />
                </div>
                <div className="flex-1 min-w-0">
                  <b className="text-xs text-[#292907] block truncate">{sub.assignmentTitle || t("audioFeedback.fallbackAssignment")}</b>
                  <span className="text-[10px] text-[#A1A397] block">
                    {sub.createdAt ? new Date(sub.createdAt).toLocaleString() : t("audioFeedback.fallbackSubmitted")} ·{" "}
                    {sub.attempts ?? 0} {sub.attempts === 1 ? t("audioFeedback.attempt") : t("audioFeedback.attempts")}
                  </span>
                  {sub.feedback && (
                    <span className="text-[10px] text-[#477337] font-bold block">
                      {t("audioFeedback.gradeScore").replace("{s}", sub.feedback.grade != null ? String(sub.feedback.grade) : "—")}
                    </span>
                  )}
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${statusStyles[sub.status || "pending"] || statusStyles.pending
                    }`}
                >
                  {(sub.status || "pending").replace(/_/g, " ")}
                </span>
                {sub.audioFile && (
                  <a
                    href={sub.audioFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-[#30402C] hover:bg-gray-50 rounded-md transition-colors"
                    title={t("audioFeedback.listenTooltip")}
                  >
                    <Play className="w-4 h-4" />
                  </a>
                )}
                <button
                  type="button"
                  className="px-3 py-1.5 bg-[#30402C] text-white font-bold text-xs rounded-md hover:bg-[#42563A] transition-colors cursor-pointer"
                  onClick={() => openFeedback(sub)}
                >
                  {sub.feedback ? t("audioFeedback.updateFeedback") : t("audioFeedback.giveFeedback")}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FEEDBACK MODAL */}
      {feedbackFor && (
        <ModalPortal onClose={() => setFeedbackFor(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
                  {t("audioFeedback.modalEyebrow")}
                </span>
                <h2 className="text-lg font-bold font-bricolage text-[#292907]">
                  {feedbackFor.assignmentTitle || t("audioFeedback.fallbackAssignment")}
                </h2>
              </div>
              <button
                type="button"
                className="text-gray-400 hover:text-gray-600"
                onClick={() => setFeedbackFor(null)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {feedbackFor.audioFile && (
              <a
                href={feedbackFor.audioFile}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#FAF9F3] border border-[#E8E6DC] rounded-lg px-3 py-2.5 mb-4 text-xs font-bold text-[#38452E] hover:bg-gray-50 transition-colors"
              >
                <Play className="w-4 h-4" />
                {t("audioFeedback.listenToRecording")}
              </a>
            )}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("audioFeedback.gradeLabel")}</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  placeholder={t("audioFeedback.gradePlaceholder")}
                  className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("audioFeedback.notesLabel")}</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t("audioFeedback.notesPlaceholder")}
                  className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744] resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("audioFeedback.recordedFeedbackLabel")}</label>
                <input
                  type="file"
                  accept="audio/*"
                  onChange={(e) => setAudioFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-[#77796E] file:mr-3 file:px-3 file:py-2 file:rounded-md file:border-0 file:bg-[#E6EAD7] file:text-[#35462C] file:text-xs file:font-bold"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  className="px-4 py-2 border border-[#D8D8CC] rounded-lg text-xs font-bold text-[#38452E] hover:bg-gray-50 transition-colors"
                  onClick={() => setFeedbackFor(null)}
                >
                  {t("audioFeedback.cancel")}
                </button>
                <button
                  type="button"
                  className="px-4 py-2 bg-[#30402C] text-white rounded-lg text-xs font-bold hover:bg-[#42563A] transition-colors disabled:opacity-50"
                  disabled={saving}
                  onClick={handleSubmit}
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 inline animate-spin mr-1" />}
                   {t("audioFeedback.submitFeedback")}
                </button>
              </div>
            </div>
          </div>
        </ModalPortal>
      )}
    </div>
  );
}
