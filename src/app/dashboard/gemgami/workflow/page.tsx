"use client";

import React, { useEffect } from "react";
import { useGemgamiWorkflowStore } from "@/stores/gemgami/useGemgamiWorkflowStore";
import { ModerationContentType } from "@/types/gemgami/queue";
import { WorkflowKanbanBoard } from "@/components/dashboard/gemgami/workflow/WorkflowKanbanBoard";
import { useI18n, TranslationKey } from "@/i18n";
import { cn } from "@/lib/utils";

interface CategoryChip {
  id: ModerationContentType;
  labelKey: TranslationKey;
}

const CATEGORIES: CategoryChip[] = [
  { id: "all", labelKey: "gemgamiQueue.filterAll" },
  { id: "course", labelKey: "gemgamiQueue.filterCourses" },
  { id: "lesson", labelKey: "gemgamiQueue.filterLessons" },
  { id: "module", labelKey: "gemgamiQueue.filterModules" },
  { id: "assignment", labelKey: "gemgamiQueue.filterAssignments" },
  { id: "quiz", labelKey: "gemgamiQueue.filterQuizzes" },
  { id: "manuscript", labelKey: "gemgamiQueue.filterManuscripts" },
];

export default function GemgamiWorkflowPage() {
  const { t } = useI18n();
  const { selectedCategory, setCategory, fetchWorkflow, items } = useGemgamiWorkflowStore();

  useEffect(() => {
    fetchWorkflow();
  }, [fetchWorkflow]);

  return (
    <div className="space-y-6 pb-12">
      {/* Header and Filter Chips */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
                {t("gemgamiWorkflow.pageTitle")}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#D9A441] text-[#292907]">
                {items.length}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#77796E] dark:text-[#A8AB9D] mt-1">
              {t("gemgamiWorkflow.pageSubtitle")}
            </p>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin pt-1">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={cn(
                  "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 shadow-2xs",
                  isActive
                    ? "bg-[#30402C] text-white ring-1 ring-[#30402C]"
                    : "bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] text-[#38452E] dark:text-[#C9CCBB] hover:bg-[#FAF9F3] dark:hover:bg-[#20271B]"
                )}
              >
                <span>{t(cat.labelKey)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Kanban Board */}
      <WorkflowKanbanBoard />
    </div>
  );
}
