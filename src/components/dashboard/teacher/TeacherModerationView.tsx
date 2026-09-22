"use client";

import React, { useState, useEffect } from "react";
import { Plus, X, Loader2, ShieldCheck, AlertTriangle } from "lucide-react";
import { TeacherModal } from "@/data/data";
import { useTeacherModerationStore, useTeacherCoursesStore } from "@/stores/teacher";
import { ModalPortal } from "@/components/ui/modal";
import { useI18n } from "@/i18n";
import { TeacherModerationSkeleton } from "./TeacherDashboardSkeleton";

interface TeacherModerationViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

const statusStyles: Record<string, string> = {
  pending: "bg-[#F6E9C6] text-[#916818]",
  approved: "bg-[#E0ECD7] text-[#477337]",
  rejected: "bg-[#F8E3E3] text-[#A33A2C]",
};

export function TeacherModerationView({}: TeacherModerationViewProps) {
  const { t } = useI18n();
  const [submitOpen, setSubmitOpen] = useState(false);
  const [contentType, setContentType] = useState("course");
  const [objectId, setObjectId] = useState("");

  const {
    queue,
    isLoading,
    error,
    fetchQueue,
    submitForModeration,
  } = useTeacherModerationStore();
  const { courses, lessons, fetchCourses, fetchCourseDetail } = useTeacherCoursesStore();

  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchQueue();
    fetchCourses();
  }, [fetchQueue, fetchCourses]);

  useEffect(() => {
    if (contentType === "lesson" && selectedCourseId) {
      fetchCourseDetail(selectedCourseId);
    }
  }, [contentType, selectedCourseId, fetchCourseDetail]);

  const handleSubmit = async () => {
    if (!objectId) return;
    setSubmitting(true);
    const ok = await submitForModeration({ contentType, objectId });
    setSubmitting(false);
    if (ok) {
      setSubmitOpen(false);
      setObjectId("");
      setSelectedCourseId("");
    }
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            {t("moderation.title")}
          </h1>
          <p className="text-xs text-[#77796E] mt-1.5">
            {t("moderation.subtitle")}
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer"
          onClick={() => setSubmitOpen(true)}
        >
          <Plus className="w-4 h-4" />
          {t("moderation.submitCta")}
        </button>
      </section>

      {error && (
        <div className="flex items-center gap-2 bg-[#F8E3E3] border border-[#F0C8C0] text-[#A33A2C] rounded-xl px-4 py-3 text-xs font-bold">
          <AlertTriangle className="w-4 h-4" />
          {error}
        </div>
      )}

      {/* QUEUE LIST */}
      {isLoading ? (
        <TeacherModerationSkeleton count={3} />
      ) : (
        <div className="space-y-3">
          {queue.length === 0 && (
            <div className="py-12 text-center text-xs text-[#77796E] bg-white border border-dashed border-[#D8D8CC] rounded-xl ">
              {t("moderation.emptyState")}
            </div>
          )}
          {queue.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#E8E6DC] rounded-xl p-4 sm:p-5 flex items-start gap-3.5 hover:border-[#D6DCBF] transition-all"
            >
              <div className="w-9 h-9 rounded-lg bg-[#FAF9F3] border border-[#E8E6DC] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#30402C]" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xs font-bold font-bricolage text-[#292907] capitalize">
                    {item.contentTypeName || t("moderation.fallbackContentType")} review
                  </h3>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${statusStyles[item.status] || statusStyles.pending}`}>
                    {item.status}
                  </span>
                </div>
                <p className="text-[11px] text-[#A1A397]">
                  {t("moderation.submittedBy")}{item.requesterName || t("moderation.fallbackSubmittedBy")} ·{" "}
                  {item.createdAt ? new Date(item.createdAt).toLocaleString() : t("moderation.fallbackTime")}
                </p>
                {item.reviewerName && (
                  <p className="text-[11px] text-[#77796E]">
                    {t("moderation.reviewedBy")}{item.reviewerName}
                    {item.reviewedAt ? ` · ${new Date(item.reviewedAt).toLocaleString()}` : ""}
                  </p>
                )}
                {item.reviewNotes && (
                  <p className="text-[11px] text-[#4A4C40] bg-[#FAF9F3] border border-[#E8E6DC] rounded-lg px-3 py-2 mt-1">
                    {item.reviewNotes}
                  </p>
                )}
                {item.digitalSignature && (
                  <p className="text-[10px] text-[#5F8744] font-mono break-all">
                     {t("moderation.signatureLabel")}{item.digitalSignature.slice(0, 40)}…
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUBMIT MODAL */}
      {submitOpen && (
        <ModalPortal onClose={() => setSubmitOpen(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
                   {t("moderation.modalEyebrow")}
                </span>
                <h2 className="text-lg font-bold font-bricolage text-[#292907]">{t("moderation.modalHeading")}</h2>
              </div>
              <button
                type="button"
                className="text-gray-400 hover:text-gray-600"
                onClick={() => setSubmitOpen(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("moderation.contentTypeLabel")}</label>
                <select
                  value={contentType}
                  onChange={(e) => {
                    setContentType(e.target.value);
                    setObjectId("");
                    setSelectedCourseId("");
                  }}
                  className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
                >
                   <option value="course">{t("moderation.optionCourse")}</option>
                   <option value="lesson">{t("moderation.optionLesson")}</option>
                </select>
              </div>

              {contentType === "lesson" && (
                <div>
                  <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("moderation.courseLabel")}</label>
                  <select
                    value={selectedCourseId}
                    onChange={(e) => {
                      setSelectedCourseId(e.target.value);
                      setObjectId("");
                    }}
                    className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
                  >
                    <option value="">{t("moderation.selectCoursePlaceholder")}</option>
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>{c.title}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#38452E] mb-1.5">
                  {contentType === "lesson" ? t("moderation.lessonLabel") : t("moderation.courseLabel")}
                </label>
                {contentType === "lesson" ? (
                  <select
                    value={objectId}
                    onChange={(e) => setObjectId(e.target.value)}
                    disabled={!selectedCourseId}
                    className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#5F8744] disabled:opacity-50"
                  >
                    <option value="">{t("moderation.selectLessonPlaceholder")}</option>
                    {(lessons || []).map((l) => (
                      <option key={l.id} value={l.id}>{l.title}</option>
                    ))}
                  </select>
                ) : (
                  <select
                    value={objectId}
                    onChange={(e) => setObjectId(e.target.value)}
                    className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
                  >
                    <option value="">{t("moderation.selectCoursePlaceholderAlt")}</option>
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>{c.title}</option>
                    ))}
                  </select>
                )}
              </div>

              <p className="text-[10px] text-[#A1A397]">
                {t("moderation.modalFooterText")}
              </p>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  className="px-4 py-2 border border-[#D8D8CC] rounded-lg text-xs font-bold text-[#38452E] hover:bg-gray-50 transition-colors"
                  onClick={() => setSubmitOpen(false)}
                >
                   {t("moderation.cancel")}
                </button>
                <button
                  type="button"
                  className="px-4 py-2 bg-[#30402C] text-white rounded-lg text-xs font-bold hover:bg-[#42563A] transition-colors disabled:opacity-50"
                  disabled={submitting || !objectId}
                  onClick={handleSubmit}
                >
                  {submitting && <Loader2 className="w-3.5 h-3.5 inline animate-spin mr-1" />}
                   {t("moderation.submitButton")}
                </button>
              </div>
            </div>
          </div>
        </ModalPortal>
      )}
    </div>
  );
}
