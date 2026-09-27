"use client";

import React from "react";
import { CurriculumStatus } from "@/types/admin/academics";
import { useI18n, CURRICULUM_LIFECYCLE_KEY } from "@/i18n";
import { CurriculumFormValues } from "./CurriculumFormModal";

interface CurriculumFormGeneralFieldsProps {
  values: CurriculumFormValues;
  programsList: { id: string; name: string }[];
  onChange: <K extends keyof CurriculumFormValues>(field: K, value: CurriculumFormValues[K]) => void;
}

export function CurriculumFormGeneralFields({
  values,
  programsList,
  onChange,
}: CurriculumFormGeneralFieldsProps) {
  const { t } = useI18n();

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            {t("adminCurriculum.labelCode")}
          </label>
          <input
            type="text"
            required
            value={values.code}
            onChange={(e) => onChange("code", e.target.value)}
            placeholder={t("adminCurriculum.phCode")}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs font-mono text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            {t("adminCurriculum.labelTrack")}
          </label>
          <select
            value={values.programId}
            onChange={(e) => onChange("programId", e.target.value)}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden cursor-pointer"
          >
            {programsList.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            {t("adminCurriculum.labelTitleEn")}
          </label>
          <input
            type="text"
            required
            value={values.title}
            onChange={(e) => onChange("title", e.target.value)}
            placeholder={t("adminCurriculum.phTitleEn")}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            {t("adminCurriculum.labelTitleAm")}
          </label>
          <input
            type="text"
            required
            value={values.titleAmharic}
            onChange={(e) => onChange("titleAmharic", e.target.value)}
            placeholder={t("adminCurriculum.phTitleAm")}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            {t("adminCurriculum.labelLifecycleStatus")}
          </label>
          <select
            value={values.status}
            onChange={(e) => onChange("status", e.target.value as CurriculumStatus)}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden cursor-pointer"
          >
            {(Object.keys(CURRICULUM_LIFECYCLE_KEY) as CurriculumStatus[]).map((s) => (
              <option key={s} value={s}>
                {t(CURRICULUM_LIFECYCLE_KEY[s])}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            {t("adminCurriculum.labelPrerequisites")}
          </label>
          <input
            type="text"
            value={values.prerequisitesStr}
            onChange={(e) => onChange("prerequisitesStr", e.target.value)}
            placeholder={t("adminCurriculum.phPrerequisites")}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
      </div>

      <div>
        <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
          {t("adminCurriculum.labelDescription")}
        </label>
        <textarea
          rows={3}
          value={values.description}
          onChange={(e) => onChange("description", e.target.value)}
          placeholder={t("adminCurriculum.phDescription")}
          className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden resize-none"
        />
      </div>
    </>
  );
}
