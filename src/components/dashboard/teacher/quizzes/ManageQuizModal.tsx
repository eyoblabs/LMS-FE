"use client";

import React, { useState } from "react";
import { X, Loader2, Trash2 } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { TeacherQuiz, TeacherAttempt } from "@/types/teacher";
import { useI18n } from "@/i18n";

interface ManageQuizModalProps {
  quiz: TeacherQuiz;
  attempts: TeacherAttempt[];
  attemptsLoading: boolean;
  onClose: () => void;
  onSaveEdit: (payload: { title: string; timeLimit: string; passingScore: string; maxAttempts: string }) => Promise<void>;
  onDelete: () => void | Promise<void>;
  onFetchAttempts: () => Promise<void>;
  onTogglePublish: () => Promise<void>;
}

export function ManageQuizModal({
  quiz,
  attempts,
  attemptsLoading,
  onClose,
  onSaveEdit,
  onDelete,
  onFetchAttempts,
  onTogglePublish,
}: ManageQuizModalProps) {
  const { t } = useI18n();
  const [showAttempts, setShowAttempts] = useState(false);
  const [editTitle, setEditTitle] = useState(quiz.title);
  const [editTimeLimit, setEditTimeLimit] = useState(String(quiz.durationMinutes || 30));
  const [editPassingScore, setEditPassingScore] = useState("60");
  const [editMaxAttempts, setEditMaxAttempts] = useState("3");

  const handleTabAttempts = async () => {
    setShowAttempts(true);
    await onFetchAttempts();
  };

  const handleSave = async () => {
    await onSaveEdit({
      title: editTitle,
      timeLimit: editTimeLimit,
      passingScore: editPassingScore,
      maxAttempts: editMaxAttempts,
    });
  };

  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 max-h-[85vh] overflow-y-auto">
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
              {t("quizzes.manageQuizEyebrow")}
            </span>
            <h2 className="text-lg font-bold font-bricolage text-[#292907]">{quiz.title}</h2>
          </div>
          <button
            type="button"
            className="text-gray-400 hover:text-gray-600"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex border-b border-[#E8E6DC] mb-4 text-xs font-bold">
          <button
            type="button"
            className={`py-2 px-4 border-b-2 transition-colors ${
              !showAttempts
                ? "border-[#30402C] text-[#30402C]"
                : "border-transparent text-[#77796E] hover:text-[#292907]"
            }`}
            onClick={() => setShowAttempts(false)}
          >
            {t("quizzes.settingsTab")}
          </button>
          <button
            type="button"
            className={`py-2 px-4 border-b-2 transition-colors ${
              showAttempts
                ? "border-[#30402C] text-[#30402C]"
                : "border-transparent text-[#77796E] hover:text-[#292907]"
            }`}
            onClick={handleTabAttempts}
          >
            {t("quizzes.attemptsAnalytics")}
          </button>
        </div>

        {!showAttempts ? (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("quizzes.titleLabel")}</label>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("quizzes.timeLimitMin")}</label>
                <input
                  type="number"
                  value={editTimeLimit}
                  onChange={(e) => setEditTimeLimit(e.target.value)}
                  className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("quizzes.passingScore")}</label>
                <input
                  type="number"
                  value={editPassingScore}
                  onChange={(e) => setEditPassingScore(e.target.value)}
                  className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("quizzes.maxAttempts")}</label>
                <input
                  type="number"
                  value={editMaxAttempts}
                  onChange={(e) => setEditMaxAttempts(e.target.value)}
                  className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
                />
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-[#E8E6DC]">
              <button
                type="button"
                className="px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-1"
                onClick={onDelete}
              >
                <Trash2 className="w-3.5 h-3.5" />
                {t("quizzes.deleteConfirmLabel")}
              </button>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="px-4 py-2 border border-[#D8D8CC] rounded-lg text-xs font-bold text-[#38452E] hover:bg-gray-50 transition-colors"
                  onClick={onTogglePublish}
                >
                  {quiz.status === "Published" ? t("quizzes.unpublish") : t("quizzes.publish")}
                </button>
                <button
                  type="button"
                  className="px-4 py-2 bg-[#30402C] text-white rounded-lg text-xs font-bold hover:bg-[#42563A] transition-colors"
                  onClick={handleSave}
                >
                  {t("quizzes.saveChanges")}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {attemptsLoading ? (
              <div className="flex justify-center py-6">
                <Loader2 className="w-5 h-5 animate-spin text-[#30402C]" />
              </div>
            ) : attempts.length === 0 ? (
              <p className="text-xs text-[#77796E] text-center py-6 bg-[#FAF9F3] rounded-lg">
                {t("quizzes.noAttempts")}
              </p>
            ) : (
              attempts.map((att) => (
                <div
                  key={att.id}
                  className="flex items-center justify-between p-3 bg-[#FAF9F3] border border-[#E8E6DC] rounded-lg text-xs"
                >
                  <div>
                    <b className="text-[#292907] block">{att.studentName || t("progressInsights.fallbackStudent")}</b>
                    <span className="text-[10px] text-[#A1A397]">
                      {t("quizzes.scoreResult", { score: att.score ?? 0, result: att.passed ? t("quizzes.resultPassed") : t("quizzes.resultFailed") })}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#77796E]">
                    {att.submittedAt ? new Date(att.submittedAt).toLocaleDateString() : ""}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </ModalPortal>
  );
}
