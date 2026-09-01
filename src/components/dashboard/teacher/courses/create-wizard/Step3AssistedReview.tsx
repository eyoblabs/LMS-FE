"use client";

import React from "react";
import { FileText, Users } from "lucide-react";
import { useI18n } from "@/i18n";
import type { CourseMaterialItem } from "./Step2AssistedMaterials";

export interface CourseMaterialDisplay {
  id: string;
  name: string;
  kind: CourseMaterialItem["kind"];
}

interface Step3AssistedReviewProps {
  title: string;
  notes: string;
  materials: CourseMaterialDisplay[];
  confirmed: boolean;
  onConfirmChange: (checked: boolean) => void;
}

export function Step3AssistedReview({
  title,
  notes,
  materials,
  confirmed,
  onConfirmChange,
}: Step3AssistedReviewProps) {
  const { t } = useI18n();

  const kindLabels: Record<CourseMaterialItem["kind"], string> = {
    manuscript: t("courseCreation.fileKindManuscript"),
    recording: t("courseCreation.fileKindRecording"),
    notes: t("courseCreation.fileKindNotes"),
    other: t("courseCreation.fileKindOther"),
  };

  return (
    <div className="space-y-5">
      <div>
        <h4 className="text-xs font-bold text-[#292907] dark:text-[#F8F7F0] uppercase tracking-wider">
          {t("courseCreation.assistedReviewTitle")}
        </h4>
        <p className="text-xs text-[#77796E] dark:text-[#9CA3AF] font-medium leading-relaxed mt-2">
          {t("courseCreation.assistedReviewNote")}
        </p>
      </div>

      {/* Review box */}
      <div className="bg-[#FAF9F3] dark:bg-[#182015] border border-[#E8E6DC] dark:border-[#2A3624] rounded-2xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-[#477337] dark:text-[#A3C982]">
          <Users className="w-4 h-4" />
          <span className="text-xs font-bold">{t("courseCreation.assistedPublishing")}</span>
        </div>

        <div className="grid grid-cols-1 gap-4 text-xs">
          <div>
            <span className="text-[#77796E] dark:text-[#9CA3AF] block mb-0.5">{t("courseCreation.assistedTitleLabel")}</span>
            <b className="text-[#292907] dark:text-[#F8F7F0]">{title || "—"}</b>
          </div>
          {notes && (
            <div>
              <span className="text-[#77796E] dark:text-[#9CA3AF] block mb-0.5">{t("courseCreation.assistedNotesLabel")}</span>
              <p className="text-[#292907] dark:text-[#F8F7F0] font-medium whitespace-pre-wrap">{notes}</p>
            </div>
          )}
        </div>

        {/* Materials */}
        <div>
          <span className="text-[#77796E] dark:text-[#9CA3AF] block mb-1.5">{t("courseCreation.materialsLabel")}</span>
          {materials.length === 0 ? (
            <p className="text-xs text-[#77796E] dark:text-[#9CA3AF] italic">
              {t("courseCreation.noMaterialsWarning")}
            </p>
          ) : (
            <ul className="space-y-1.5">
              {materials.map((m) => (
                <li key={m.id} className="flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-[#477337] dark:text-[#A3C982] shrink-0" />
                  <span className="text-xs font-bold text-[#292907] dark:text-[#F8F7F0] truncate flex-1">{m.name}</span>
                  <span className="text-[11px] text-[#77796E] dark:text-[#9CA3AF] whitespace-nowrap">
                    {kindLabels[m.kind]}
                  </span>
                </li>
              ))}
            </ul>
          )}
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
        <span>{t("courseCreation.assistedConfirmLabel")}</span>
      </label>
    </div>
  );
}
