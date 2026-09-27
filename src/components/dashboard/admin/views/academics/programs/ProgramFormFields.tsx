"use client";

import React from "react";
import { ProgramType, ProgramStatus } from "@/types/admin/academics";
import { useI18n } from "@/i18n";
import {
  PROGRAM_STATUS_KEY,
  PROGRAM_STATUS_OPTIONS,
  PROGRAM_TYPE_KEY,
  PROGRAM_TYPE_OPTIONS,
} from "./programKeys";

export interface ProgramFormValues {
  name: string;
  nameAmharic: string;
  code: string;
  type: ProgramType;
  duration: string;
  leadInstructor: string;
  status: ProgramStatus;
  description: string;
}

interface ProgramFormFieldsProps {
  values: ProgramFormValues;
  setField: <K extends keyof ProgramFormValues>(key: K, value: ProgramFormValues[K]) => void;
}

export function ProgramFormFields({ values, setField }: ProgramFormFieldsProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-4 text-xs font-manrope">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="space-y-1.5">
          <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
            {t("adminPrograms.labelNameEn")}
          </label>
          <input
            type="text"
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
            placeholder={t("adminPrograms.phNameEn")}
            required
            className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </div>
        <div className="space-y-1.5">
          <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
            {t("adminPrograms.labelNameAm")}
          </label>
          <input
            type="text"
            value={values.nameAmharic}
            onChange={(e) => setField("nameAmharic", e.target.value)}
            placeholder={t("adminPrograms.phNameAm")}
            className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="space-y-1.5">
          <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
            {t("adminPrograms.labelCode")}
          </label>
          <input
            type="text"
            value={values.code}
            onChange={(e) => setField("code", e.target.value)}
            placeholder={t("adminPrograms.phCode")}
            className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </div>
        <div className="space-y-1.5">
          <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
            {t("adminPrograms.labelType")}
          </label>
          <select
            value={values.type}
            onChange={(e) => setField("type", e.target.value as ProgramType)}
            className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25] cursor-pointer"
          >
            {PROGRAM_TYPE_OPTIONS.map((type) => (
              <option key={type} value={type}>
                {t(PROGRAM_TYPE_KEY[type])}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
            {t("adminPrograms.labelDuration")}
          </label>
          <input
            type="text"
            value={values.duration}
            onChange={(e) => setField("duration", e.target.value)}
            placeholder={t("adminPrograms.phDuration")}
            className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="space-y-1.5">
          <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
            {t("adminPrograms.labelLeadInstructor")}
          </label>
          <input
            type="text"
            value={values.leadInstructor}
            onChange={(e) => setField("leadInstructor", e.target.value)}
            placeholder={t("adminPrograms.phLeadInstructor")}
            className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </div>
        <div className="space-y-1.5">
          <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
            {t("adminPrograms.labelOfferingStatus")}
          </label>
          <select
            value={values.status}
            onChange={(e) => setField("status", e.target.value as ProgramStatus)}
            className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25] cursor-pointer"
          >
            {PROGRAM_STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {t(PROGRAM_STATUS_KEY[status])}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
          {t("adminPrograms.labelDescription")}
        </label>
        <textarea
          rows={3}
          value={values.description}
          onChange={(e) => setField("description", e.target.value)}
          placeholder={t("adminPrograms.phDescription")}
          className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25] resize-none"
        />
      </div>
    </div>
  );
}
