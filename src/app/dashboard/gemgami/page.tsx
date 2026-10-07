"use client";

import React from "react";
import { ShieldCheck, BookOpen } from "lucide-react";
import { useI18n } from "@/i18n";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import { GemgamiReviewerView } from "@/components/dashboard/gemgami/GemgamiReviewerView";
import { GemgamiSkeleton } from "@/components/dashboard/gemgami/GemgamiSkeleton";

const GEMGAMI_ROLES = ["committee", "gemgami", "admin"] as const;

export default function GemgamiPage() {
  const { ready, allowed } = useRoleGuard(GEMGAMI_ROLES);
  const { t } = useI18n();

  if (!ready || !allowed) {
    return <GemgamiSkeleton />;
  }

  return (
    <div className="space-y-6 pb-12 font-manrope">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EBE8DC] dark:border-[#2C3826] pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#30402C] text-white">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
                {t("studentGemgami.boardTitle")}
              </h1>
              <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-0.5">
                {t("studentGemgami.boardSubtitle")}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#EAF1E7] text-[#2C5228] dark:bg-[#253520] dark:text-[#A9DEA5]">
            <BookOpen className="w-3.5 h-3.5" />
            {t("studentGemgami.committeeActive")}
          </span>
        </div>
      </div>

      {/* Reviewer Workspace */}
      <GemgamiReviewerView />
    </div>
  );
}
