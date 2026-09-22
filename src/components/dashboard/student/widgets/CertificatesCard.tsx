"use client";

import React from "react";
import Link from "next/link";
import { Award, ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";

export function CertificatesCard() {
  const { t } = useI18n();
  const { data } = useStudentDashboardStore();

  if (!data) return null;

  const earnedCount = data.certificates.earnedCount;

  return (
    <div className="p-4 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs flex items-center gap-4">
      {/* Icon Badge */}
      <div className="w-11 h-11 rounded-full bg-[#F6EFDF] dark:bg-[#382E19] text-[#A6781D] dark:text-[#E2B755] flex items-center justify-center shrink-0 shadow-2xs">
        <Award className="w-5 h-5" />
      </div>

      <div className="flex-1 min-w-0">
        <span className="text-[10px] font-bold tracking-wider uppercase text-[#888F80] dark:text-[#9EA596]">
          {t("studentDashboard.certEyebrow")}
        </span>
        <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7]">
          {earnedCount > 0
            ? t("studentDashboard.certEarned", { n: earnedCount })
            : t("studentDashboard.certNone")}
        </h3>
        <Link
          href="/dashboard/certificates"
          className="text-xs font-semibold text-[#485040] dark:text-[#C5CCBD] hover:text-[#1F251A] inline-flex items-center gap-1 mt-0.5 group"
        >
          <span>{t("studentDashboard.viewCertificate")}</span>
          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}