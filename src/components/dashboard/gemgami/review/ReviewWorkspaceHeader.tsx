"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle, AlertTriangle, ShieldCheck } from "lucide-react";
import { useGemgamiReviewStore } from "@/stores/gemgami/useGemgamiReviewStore";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

interface ReviewWorkspaceHeaderProps {
  onOpenDecision: (mode: "approve" | "reject") => void;
}

export function ReviewWorkspaceHeader({ onOpenDecision }: ReviewWorkspaceHeaderProps) {
  const { t } = useI18n();
  const { item, allCriteriaMet } = useGemgamiReviewStore();

  if (!item) return null;

  const canApprove = allCriteriaMet();
  const isApproved = item.status === "approved";

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs space-y-4">
      {/* Top back navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard/gemgami/queue"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#77796E] dark:text-[#A8AB9D] hover:text-[#30402C] dark:hover:text-[#D9A441] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t("gemgamiReview.backToQueue")}</span>
        </Link>

        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#FAF9F3] dark:bg-[#20271B] text-[#556B3A] dark:text-[#93A085] border border-[#E8E6DC] dark:border-[#2F3C28]">
          {item.contentTypeName}
        </span>
      </div>

      {/* Main Title and Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
        <div className="space-y-1 max-w-2xl">
          <h1 className="text-xl sm:text-2xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD] leading-tight">
            {item.title}
          </h1>
          <p className="text-xs text-[#77796E] dark:text-[#A8AB9D]">
            <span className="font-semibold text-[#292907] dark:text-[#ECE9DD]">
              {item.requesterName}
            </span>{" "}
            · {item.category}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          {isApproved ? (
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EBF5E9] text-[#2F6B27] font-bold text-xs border border-[#CDE5C9]">
              <ShieldCheck className="w-4 h-4" />
              <span>{t("gemgamiReview.clearedBadge")}</span>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenDecision("reject")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#F5C2B8] bg-[#FDF2F0] hover:bg-[#FBE8E5] text-[#C84B31] text-xs font-semibold transition-colors cursor-pointer"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{t("gemgamiReview.btnReject")}</span>
              </button>

              <button
                type="button"
                disabled={!canApprove}
                onClick={() => onOpenDecision("approve")}
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs",
                  canApprove
                    ? "bg-[#30402C] hover:bg-[#253222] text-white cursor-pointer"
                    : "bg-[#EAE8DE] dark:bg-[#252E20] text-[#8C9081] cursor-not-allowed"
                )}
              >
                <CheckCircle className="w-4 h-4" />
                <span>{t("gemgamiReview.btnApprove")}</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
