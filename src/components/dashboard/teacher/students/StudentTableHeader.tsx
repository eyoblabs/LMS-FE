"use client";

import React from "react";
import { useI18n } from "@/i18n";

interface StudentTableHeaderProps {
  allSelected: boolean;
  onToggleSelectAll: () => void;
}

export function StudentTableHeader({
  allSelected,
  onToggleSelectAll,
}: StudentTableHeaderProps) {
  const { t } = useI18n();
  return (
    <thead>
      <tr className="border-b border-[#E8E6DC] bg-[#FAF9F3] text-[10px] font-bold text-[#77796E] uppercase tracking-wider">
        <th className="py-3 px-4 w-10">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={onToggleSelectAll}
            aria-label="Select all students"
            title="Select all students"
            className="rounded border-gray-300 accent-[#30402C] cursor-pointer"
          />
        </th>
        <th className="py-3 px-4">{t("students.columnStudent")}</th>
        <th className="py-3 px-4">{t("students.columnCourse")}</th>
        <th className="py-3 px-4">{t("students.columnProgress")}</th>
        <th className="py-3 px-4">{t("students.attendance")}</th>
        <th className="py-3 px-4">{t("students.columnGrade")}</th>
        <th className="py-3 px-4">{t("students.columnLastActivity")}</th>
        <th className="py-3 px-4 text-right">{t("students.columnAction")}</th>
      </tr>
    </thead>
  );
}
