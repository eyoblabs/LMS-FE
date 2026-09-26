"use client";

import React from "react";
import { AlertCircle, ClipboardList, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n, statusKey, type TranslationKey } from "@/i18n";
import { recentAssignmentsData } from "@/data/data";

/** Baked status values stay English for comparison; only the label is localized. */
const STATUS_LABEL_KEY: Record<string, TranslationKey> = {
  URGENT: "studentLegacy.statusUrgent",
  "TO DO": "studentLegacy.statusToDo",
  SUBMITTED: "studentLegacy.statusSubmitted",
};

export function RecentAssignments() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-[#F9F8F4] p-6 mt-4">
      <h2 className="font-bricolage text-lg font-bold text-foreground">{t("studentLegacy.recentAssignments")}</h2>
      
      <div className="flex flex-col gap-3">
        {recentAssignmentsData.map((assignment, i) => (
          <div key={i} className="group flex items-center justify-between rounded-2xl bg-card p-4 shadow-sm border border-transparent hover:border-brand-gold/30 hover:shadow-md transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border group-hover:border-brand-gold/50 transition-colors">
                {/* Dynamically assign icons based on status */}
                {assignment.status === "URGENT" && <AlertCircle className="h-5 w-5 text-red-500 group-hover:scale-110 transition-transform" strokeWidth={1.5} />}
                {assignment.status === "TO DO" && <ClipboardList className="h-5 w-5 text-brand-gold group-hover:scale-110 transition-transform" strokeWidth={1.5} />}
                {assignment.status === "SUBMITTED" && <CheckCircle2 className="h-5 w-5 text-green-600 group-hover:scale-110 transition-transform" strokeWidth={1.5} />}
              </div>
              <div className="flex flex-col justify-center gap-0.5">
                <h3 className="text-sm font-semibold text-foreground group-hover:text-brand-gold transition-colors">{assignment.title}</h3>
                {/* TODO(i18n): Due in 4 hours / Due Oct 25 / Submitted Oct 22 — baked English in src/data/data.ts, outside this file's scope */}
                <span className={cn("text-[10px] font-medium", assignment.status === "URGENT" ? "text-red-500" : "text-muted-foreground")}>
                  {assignment.time}
                </span>
              </div>
            </div>
            
            <div className={cn("rounded px-2 py-0.5 text-[9px] font-bold tracking-wider transition-transform group-hover:scale-105", assignment.statusColor)}>
              {t(statusKey(STATUS_LABEL_KEY, assignment.status, "studentLegacy.statusToDo"))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
