"use client";

import React from "react";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useI18n } from "@/i18n";

export default function GemgamiDashboardPage() {
  const { t } = useI18n();
  const user = useAuthStore((s) => s.user);
  const reviewerName = user?.name?.split(" ")[0] || "Reviewer";

  return (
    <div className="space-y-6">
      {/* Banner matching Figma greeting */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
            {t("gemgamiDashboard.greeting", { name: reviewerName })}
          </h1>
          <p className="text-xs sm:text-sm text-[#77796E] dark:text-[#A8AB9D] mt-1">
            {t("gemgamiSidebar.theologicalReviewer")} — {t("gemgamiSidebar.committeeTitle")}
          </p>
        </div>

        <Link
          href="/dashboard/gemgami/queue"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#30402C] hover:bg-[#253222] text-white text-xs font-semibold shadow-xs transition-colors shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{t("gemgamiDashboard.startReviewing")}</span>
        </Link>
      </div>
    </div>
  );
}
