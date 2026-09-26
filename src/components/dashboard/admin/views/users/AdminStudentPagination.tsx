"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n, formatNumber, type TranslationKey } from "@/i18n";

interface AdminStudentPaginationProps {
  currentPage: number;
  totalCount: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
  /** Translation key for the entity noun, e.g. `adminNav.students`. */
  entityKey?: TranslationKey;
}

export function AdminStudentPagination({
  currentPage,
  totalCount,
  pageSize,
  onPageChange,
  isLoading = false,
  entityKey = "adminNav.students",
}: AdminStudentPaginationProps) {
  const { t, language } = useI18n();
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const startItem = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalCount);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="p-4 border-t border-[#F0EFEA] dark:border-[#2A3424] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7A8272] dark:text-[#9DA694]">
      <span>
        {isLoading && totalCount === 0 ? (
          <span className="inline-block w-36 h-3.5 rounded shimmer align-middle" />
        ) : (
          t("adminTables.showingRange", {
            from: formatNumber(startItem, language),
            to: formatNumber(endItem, language),
            total: formatNumber(totalCount, language),
            entity: t(entityKey),
          })
        )}
      </span>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1 || isLoading}
          className="p-1.5 rounded-lg border border-[#E0DED4] dark:border-[#2F3A29] hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          title={t("adminCommon.previousPage")}
          aria-label={t("adminCommon.previousPage")}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            disabled={isLoading}
            className={`min-w-7 h-7 px-1.5 rounded-lg font-bold text-xs transition-colors cursor-pointer ${
              currentPage === p
                ? "bg-[#253924] dark:bg-[#3A4A31] text-white shadow-xs"
                : "border border-[#E0DED4] dark:border-[#2F3A29] text-[#292907] dark:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/5"
            }`}
          >
            {p}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages || isLoading}
          className="p-1.5 rounded-lg border border-[#E0DED4] dark:border-[#2F3A29] hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          title={t("adminCommon.nextPage")}
          aria-label={t("adminCommon.nextPage")}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
