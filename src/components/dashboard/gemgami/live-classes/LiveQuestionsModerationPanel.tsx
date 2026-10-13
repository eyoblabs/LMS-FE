"use client";

import React, { useEffect, useState, useCallback } from "react";
import { MessageCircleQuestion, CheckCircle2, XCircle, Mic, RefreshCw, ThumbsUp } from "lucide-react";
import { toast } from "sonner";
import axiosInstance from "@/lib/axios";
import { LiveQuestionItem, LiveQuestionStatus } from "@/types/gemgami/liveQuestions";
import { useI18n } from "@/i18n";

export function LiveQuestionsModerationPanel() {
  const { t } = useI18n();
  const [questions, setQuestions] = useState<LiveQuestionItem[]>([]);
  const [filter, setFilter] = useState<"all" | LiveQuestionStatus>("pending");
  const [isLoading, setIsLoading] = useState(false);
  const [activeActionId, setActiveActionId] = useState<string | null>(null);

  const fetchQuestions = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await axiosInstance.get<{ results: LiveQuestionItem[] }>(
        "/api/gemgami/live-classes/questions",
        { params: { status: filter } }
      );
      setQuestions(res.data?.results ?? []);
    } catch (err: unknown) {
      console.error("Failed to load live questions:", err);
    } finally {
      setIsLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const res = await axiosInstance.get<{ results: LiveQuestionItem[] }>(
          "/api/gemgami/live-classes/questions",
          { params: { status: filter } }
        );
        if (!ignore) {
          setQuestions(res.data?.results ?? []);
        }
      } catch (err: unknown) {
        console.error("Failed to load live questions:", err);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, [filter]);

  const updateStatus = async (id: string, newStatus: LiveQuestionStatus) => {
    setActiveActionId(id);
    try {
      await axiosInstance.patch(`/api/gemgami/live-classes/questions/${id}`, {
        status: newStatus,
      });
      setQuestions((prev) =>
        prev.map((q) => (q.id === id ? { ...q, status: newStatus } : q))
      );
      toast.success(t("gemgamiQuestions.updateSuccess"));
    } catch {
      toast.error(t("gemgamiTeachers.actionFailed"));
    } finally {
      setActiveActionId(null);
    }
  };

  const getTabLabel = (tab: "all" | LiveQuestionStatus) => {
    switch (tab) {
      case "pending":
        return t("gemgamiQuestions.tabPending");
      case "answering":
      case "answered":
        return t("gemgamiQuestions.actionAnswered");
      case "rejected":
        return t("gemgamiQuestions.statusDismissed");
      default:
        return t("gemgamiQuestions.tabAll");
    }
  };

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E8E6DC] dark:border-[#2A2F22]">
        <div className="flex items-center gap-2">
          <MessageCircleQuestion className="w-5 h-5 text-[#30402C] dark:text-[#D9A441]" />
          <div>
            <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiQuestions.panelTitle")}
            </h3>
            <p className="text-[11px] text-[#77796E] dark:text-[#A8AB9D]">
              {t("gemgamiQuestions.panelSubtitle")}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] p-1 border border-[#E8E6DC] dark:border-[#2A2F22]">
            {(["pending", "answering", "answered", "rejected", "all"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg capitalize transition-colors ${
                  filter === tab
                    ? "bg-[#30402C] text-white shadow-xs"
                    : "text-[#77796E] hover:text-[#292907] dark:hover:text-[#ECE9DD]"
                }`}
              >
                {getTabLabel(tab)}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={fetchQuestions}
            disabled={isLoading}
            className="p-1.5 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] text-[#77796E] hover:bg-[#FAF9F5] dark:hover:bg-[#202B1E]"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* List */}
      {questions.length > 0 ? (
        <div className="space-y-2.5">
          {questions.map((q) => (
            <div
              key={q.id}
              className="p-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#292907] dark:text-[#ECE9DD]">
                    {q.studentName}
                  </span>
                  <span className="text-[10px] text-[#77796E] flex items-center gap-1">
                    <ThumbsUp className="w-3.5 h-3.5 text-[#30402C] dark:text-[#D9A441]" />
                    {q.upvotes}
                  </span>
                  <span
                    className={`px-2 py-0.2 rounded-full text-[9px] font-bold uppercase ${
                      q.status === "answering"
                        ? "bg-amber-500/10 text-amber-700 dark:text-amber-400"
                        : q.status === "answered"
                        ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                        : q.status === "rejected"
                        ? "bg-rose-500/10 text-rose-700 dark:text-rose-400"
                        : "bg-blue-500/10 text-blue-700 dark:text-blue-400"
                    }`}
                  >
                    {q.status}
                  </span>
                </div>
                <p className="text-xs text-[#292907]/90 dark:text-[#ECE9DD]/90">
                  {q.text}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                {q.status === "pending" && (
                  <button
                    type="button"
                    disabled={activeActionId === q.id}
                    onClick={() => updateStatus(q.id, "answering")}
                    className="px-2.5 py-1 rounded-lg bg-[#30402C] text-white hover:bg-[#40572D] flex items-center gap-1 text-[11px] font-semibold shadow-xs"
                  >
                    <Mic className="w-3 h-3" />
                    {t("gemgamiQuestions.actionApprove")}
                  </button>
                )}
                {q.status === "answering" && (
                  <button
                    type="button"
                    disabled={activeActionId === q.id}
                    onClick={() => updateStatus(q.id, "answered")}
                    className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 flex items-center gap-1 text-[11px] font-semibold"
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    {t("gemgamiQuestions.actionAnswered")}
                  </button>
                )}
                {q.status !== "rejected" && (
                  <button
                    type="button"
                    disabled={activeActionId === q.id}
                    onClick={() => updateStatus(q.id, "rejected")}
                    className="px-2 py-1 rounded-lg border border-rose-300 dark:border-rose-900/40 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 flex items-center gap-1 text-[11px]"
                  >
                    <XCircle className="w-3 h-3" />
                    {t("gemgamiQuestions.actionDismiss")}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-8 text-center text-xs text-[#77796E] dark:text-[#A8AB9D]">
          {t("gemgamiQuestions.emptyState")}
        </div>
      )}
    </div>
  );
}
