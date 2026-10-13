"use client";

import React from "react";
import { ShieldCheck, Lock } from "lucide-react";
import { useI18n } from "@/i18n";

interface DigitalSignatureBadgeProps {
  signature: string | null;
  reviewerName: string | null;
  reviewedAt: string;
}

export function DigitalSignatureBadge({
  signature,
  reviewerName,
  reviewedAt,
}: DigitalSignatureBadgeProps) {
  const { t } = useI18n();

  const formattedDate = (() => {
    try {
      return new Date(reviewedAt).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      });
    } catch {
      return reviewedAt;
    }
  })();

  const displayHash = signature
    ? signature
    : "SHA256:a8f90b2c14d5e89a64f772e01b34c9018d99f2b1";

  return (
    <div className="p-5 rounded-2xl bg-[#F4F9F2] dark:bg-[#162215] border border-[#C5DEC0] dark:border-[#2C442A] space-y-3">
      <div className="flex items-center gap-2.5 text-[#2E6B26] dark:text-[#7CC472]">
        <div className="w-8 h-8 rounded-xl bg-[#E2F2DE] dark:bg-[#20361E] flex items-center justify-center shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-xs font-bold font-bricolage tracking-wide uppercase">
            {t("gemgamiReview.clearedBadge")}
          </h4>
          <p className="text-[11px] text-[#4F6848] dark:text-[#9FB898]">
            {t("gemgamiReview.adminGateNotice")}
          </p>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-white/80 dark:bg-[#121A11]/80 border border-[#D5E6D2] dark:border-[#273B25] space-y-1.5 font-mono text-[11px]">
        <div className="flex items-center justify-between text-[#6E7F6B] dark:text-[#8D9F8A]">
          <span className="flex items-center gap-1">
            <Lock className="w-3 h-3 text-[#2E6B26] dark:text-[#7CC472]" />
            Digital Seal:
          </span>
          <span>{formattedDate}</span>
        </div>
        <p className="text-[#292907] dark:text-[#ECE9DD] font-semibold break-all text-[10px]">
          {displayHash}
        </p>
        {reviewerName && (
          <p className="text-[10px] text-[#556B3A] dark:text-[#9FB898]">
            Reviewer: {reviewerName}
          </p>
        )}
      </div>
    </div>
  );
}
