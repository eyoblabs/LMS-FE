"use client";

import React from "react";
import { BookOpen, Check, Users, AlertTriangle, Star } from "lucide-react";
import { useI18n } from "@/i18n";

interface Step6ReviewSubmitProps {
  method: "self-service" | "assisted";
  programType: "long-term" | "short";
  title?: string;
  thumbnail?: File | null;
  confirmed: boolean;
  onConfirmChange: (checked: boolean) => void;
}

export function Step6ReviewSubmit({
  method,
  programType,
  title,
  thumbnail,
  confirmed,
  onConfirmChange,
}: Step6ReviewSubmitProps) {
  const { t } = useI18n();

  const previewUrl = React.useMemo(() => {
    if (!thumbnail) return null;
    return URL.createObjectURL(thumbnail);
  }, [thumbnail]);

  React.useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const miniWorkflow = [
    { key: "draft", label: t("lifecycle.draft"), isCurrent: true },
    { key: "submit", label: t("lifecycle.submit") },
    { key: "review", label: t("lifecycle.gemgamiReview") },
    { key: "revision", label: t("lifecycle.revision") },
    { key: "approved", label: t("lifecycle.approved") },
    { key: "published", label: t("lifecycle.published"), isStar: true },
  ];

  return (
    <div className="space-y-5">
      {/* Review Box */}
      <div className="bg-[#FAF9F3] dark:bg-[#182015] border border-[#E8E6DC] dark:border-[#2A3624] rounded-2xl p-5 space-y-3">
        <h4 className="text-xs font-bold text-[#292907] dark:text-[#F8F7F0] uppercase tracking-wider">
          {t("courseCreation.reviewTitle")}
        </h4>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <span className="text-[#77796E] dark:text-[#9CA3AF] block mb-0.5">{t("courseCreation.publishingMethod")}</span>
            <b className="text-[#292907] dark:text-[#F8F7F0]">
              {method === "self-service" ? t("courseCreation.selfServicePublishing") : t("courseCreation.assistedPublishing")}
            </b>
          </div>
          <div>
            <span className="text-[#77796E] dark:text-[#9CA3AF] block mb-0.5">{t("courseCreation.programType")}</span>
            <b className="text-[#292907] dark:text-[#F8F7F0]">
              {programType === "long-term" ? t("courseCreation.longTermProgram") : t("courseCreation.shortCourse")}
            </b>
          </div>
        </div>

        {thumbnail && previewUrl && (
          <div className="pt-3 border-t border-[#E8E6DC] dark:border-[#2A3624] flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt="Course thumbnail"
              className="w-16 h-10 object-cover rounded-lg border border-[#D8D8CC] dark:border-[#2A3624] shrink-0"
            />
            <div className="min-w-0 flex-1">
              <span className="text-[11px] text-[#77796E] dark:text-[#9CA3AF] block">{t("courseCreation.thumbnailLabel")}</span>
              <p className="text-xs font-bold text-[#292907] dark:text-[#F8F7F0] truncate">{title || thumbnail.name}</p>
            </div>
          </div>
        )}
      </div>

      <p className="text-xs text-[#77796E] dark:text-[#9CA3AF] font-medium leading-relaxed">
        {t("courseCreation.reviewNote")}
      </p>

      {/* Mini Workflow Tracker */}
      <div className="bg-[#FAF9F3] dark:bg-[#182015] border border-[#E8E6DC] dark:border-[#2A3624] rounded-2xl p-4 overflow-x-auto">
        <div className="flex items-center justify-between min-w-[500px] px-2">
          {miniWorkflow.map((item, idx) => {
            const isLast = idx === miniWorkflow.length - 1;
            return (
              <React.Fragment key={item.key}>
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs transition-all ${
                      item.isCurrent
                        ? "border-2 border-[#30402C] dark:border-[#526F47] bg-[#EFF4EA] dark:bg-[#253220] text-[#30402C] dark:text-[#A3C982] font-bold"
                        : "border border-[#D8D8CC] dark:border-[#2A3624] bg-white dark:bg-[#131811] text-[#77796E] dark:text-[#9CA3AF]"
                    }`}
                  >
                    {item.key === "draft" ? (
                      <BookOpen className="w-4 h-4 text-[#30402C] dark:text-[#A3C982]" />
                    ) : item.key === "review" ? (
                      <Users className="w-3.5 h-3.5" />
                    ) : item.key === "revision" ? (
                      <AlertTriangle className="w-3.5 h-3.5" />
                    ) : item.isStar ? (
                      <Star className="w-3.5 h-3.5" />
                    ) : (
                      <Check className="w-3.5 h-3.5" />
                    )}
                  </div>
                  <span className="text-[11px] font-bold text-[#292907] dark:text-[#F8F7F0] whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
                {!isLast && <div className="flex-1 h-px bg-[#D8D8CC] dark:bg-[#2A3624] mx-2 -mt-4" />}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Canonical Confirmation Checkbox */}
      <label className="flex items-start gap-2.5 text-xs text-[#292907] dark:text-[#F8F7F0] font-semibold cursor-pointer pt-1">
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(e) => onConfirmChange(e.target.checked)}
          className="mt-0.5 w-4 h-4 accent-[#30402C] rounded cursor-pointer shrink-0"
        />
        <span>{t("courseCreation.confirmLabel")}</span>
      </label>
    </div>
  );
}
