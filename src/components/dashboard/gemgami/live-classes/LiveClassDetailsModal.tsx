"use client";

import React from "react";
import { useGemgamiLiveClassesStore } from "@/stores/gemgami/useGemgamiLiveClassesStore";
import { useI18n } from "@/i18n";
import { BookOpen, Calendar, Clock, Users, X, CheckCircle2 } from "lucide-react";

export function LiveClassDetailsModal() {
  const { t } = useI18n();
  const item = useGemgamiLiveClassesStore((s) => s.activeDetailsModal);
  const closeModal = useGemgamiLiveClassesStore((s) => s.closeDetailsModal);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] rounded-2xl shadow-xl overflow-hidden p-6 space-y-5 max-h-[90vh] overflow-y-auto scrollbar-thin">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FAF9F5] dark:bg-[#202B1E] text-[#556B3A] dark:text-[#A8AB9D] border border-[#E8E6DC] dark:border-[#2A2F22]">
              {item.category}
            </span>
            <h3 className="text-base font-bold text-[#292907] dark:text-[#ECE9DD]">
              {item.title}
            </h3>
            <p className="text-xs text-[#77796E] dark:text-[#A8AB9D]">
              {item.instructorName} · {item.instructorTitle}
            </p>
          </div>
          <button
            onClick={closeModal}
            className="p-1.5 rounded-lg text-[#77796E] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Schedule & capacity bar */}
        <div className="grid grid-cols-3 gap-2.5 p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22]">
          <div className="flex items-center gap-2 text-[11px] text-[#292907] dark:text-[#ECE9DD]">
            <Calendar className="w-3.5 h-3.5 text-[#77796E]" />
            <span>{new Date(item.scheduledAt).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-[#292907] dark:text-[#ECE9DD]">
            <Clock className="w-3.5 h-3.5 text-[#77796E]" />
            <span>{item.durationMinutes} mins</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-[#292907] dark:text-[#ECE9DD]">
            <Users className="w-3.5 h-3.5 text-[#77796E]" />
            <span>{item.expectedStudents} students</span>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <h4 className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD]">
            Session Overview
          </h4>
          <p className="text-xs text-[#77796E] dark:text-[#A8AB9D] leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Theological objectives */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD] flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-[#30402C] dark:text-[#D9A441]" />
            {t("gemgamiLiveClasses.detailsModalTitle")}
          </h4>
          <ul className="space-y-1.5">
            {item.theologicalObjectives.map((obj, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-xs text-[#77796E] dark:text-[#A8AB9D]"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Committee feedback if exists */}
        {item.committeeNotes && (
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 space-y-1">
            <span className="text-[10px] font-bold text-amber-800 dark:text-amber-400 uppercase tracking-wider">
              {t("gemgamiLiveClasses.decisionNotesLabel")}
            </span>
            <p className="text-xs text-amber-700 dark:text-amber-300">
              {item.committeeNotes}
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="flex justify-end pt-2 border-t border-[#E8E6DC] dark:border-[#2A2F22]">
          <button
            onClick={closeModal}
            className="px-4 py-2 text-xs font-bold rounded-xl bg-[#30402C] text-white hover:bg-[#40572D] transition-colors"
          >
            {t("gemgamiLiveClasses.closeBtn")}
          </button>
        </div>
      </div>
    </div>
  );
}
