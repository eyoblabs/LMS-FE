"use client";

import React from "react";
import { DiscussionModerationList } from "@/components/dashboard/gemgami/discussions/DiscussionModerationList";
import { DiscussionActionDialog } from "@/components/dashboard/gemgami/discussions/DiscussionActionDialog";
import { useI18n } from "@/i18n";
import { MessageSquare } from "lucide-react";

export default function GemgamiDiscussionsPage() {
  const { t } = useI18n();

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] text-[#30402C] dark:text-[#D9A441]">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiDiscussions.pageTitle")}
            </h1>
          </div>
          <p className="text-xs text-[#77796E] dark:text-[#A8AB9D]">
            {t("gemgamiDiscussions.pageSubtitle")}
          </p>
        </div>
      </div>

      {/* Main moderation list */}
      <DiscussionModerationList />

      {/* Action modal dialog */}
      <DiscussionActionDialog />
    </div>
  );
}
