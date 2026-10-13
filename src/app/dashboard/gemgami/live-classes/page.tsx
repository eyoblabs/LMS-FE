"use client";

import React from "react";
import { LiveClassesList } from "@/components/dashboard/gemgami/live-classes/LiveClassesList";
import { LiveClassDecisionModal } from "@/components/dashboard/gemgami/live-classes/LiveClassDecisionModal";
import { LiveClassDetailsModal } from "@/components/dashboard/gemgami/live-classes/LiveClassDetailsModal";
import { LiveQuestionsModerationPanel } from "@/components/dashboard/gemgami/live-classes/LiveQuestionsModerationPanel";
import { useI18n } from "@/i18n";
import { Video } from "lucide-react";

export default function GemgamiLiveClassesPage() {
  const { t } = useI18n();

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] text-[#30402C] dark:text-[#D9A441]">
              <Video className="w-5 h-5" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiLiveClasses.pageTitle")}
            </h1>
          </div>
          <p className="text-xs text-[#77796E] dark:text-[#A8AB9D]">
            {t("gemgamiLiveClasses.pageSubtitle")}
          </p>
        </div>
      </div>

      {/* Main list */}
      <LiveClassesList />

      {/* Live Q&A Question Moderation Panel */}
      <LiveQuestionsModerationPanel />

      {/* Modals */}
      <LiveClassDecisionModal />
      <LiveClassDetailsModal />
    </div>
  );
}
