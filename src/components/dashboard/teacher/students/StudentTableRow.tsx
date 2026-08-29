"use client";

import React from "react";
import { StudentAvatar } from "./StudentAvatar";
import { ProgressBar } from "./ProgressBar";
import { StudentRow } from "./StudentDetailPanel";
import { useI18n } from "@/i18n";

interface StudentTableRowProps {
  row: StudentRow;
  isSelected: boolean;
  isViewing: boolean;
  onToggleSelect: (id: string) => void;
  onViewStudent: (student: StudentRow) => void;
}

export function StudentTableRow({
  row,
  isSelected,
  isViewing,
  onToggleSelect,
  onViewStudent,
}: StudentTableRowProps) {
  const { t } = useI18n();
  return (
    <tr
      className={`hover:bg-[#FAFBF5] transition-colors ${
        isViewing ? "bg-[#F4F6ED]" : ""
      }`}
    >
      <td className="py-3.5 px-4">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(row.id)}
          aria-label={`Select ${row.name}`}
          title={`Select ${row.name}`}
          className="rounded border-gray-300 accent-[#30402C] cursor-pointer"
        />
      </td>
      <td className="py-3.5 px-4 font-semibold text-[#292907]">
        <div className="flex items-center gap-2.5">
          <StudentAvatar initials={row.initials} bgClass={row.avatarBg} size="sm" />
          <span>{row.name}</span>
        </div>
      </td>
      <td className="py-3.5 px-4 text-[#606356] font-medium">{row.course}</td>
      <td className="py-3.5 px-4 w-44">
        <ProgressBar value={row.progress} />
      </td>
      <td className="py-3.5 px-4 text-[#292907] font-semibold">{row.attendance}</td>
      <td className="py-3.5 px-4 font-bold text-[#292907]">{row.grade}</td>
      <td className="py-3.5 px-4 text-[#77796E]">{row.lastActivity}</td>
      <td className="py-3.5 px-4 text-right">
        <button
          type="button"
          className="px-4 py-1.5 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
          onClick={() => onViewStudent(row)}
        >
          {t("common.view")}
        </button>
      </td>
    </tr>
  );
}
