"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n } from "@/i18n";

interface CoursePaginationProps {
  currentPage: number;
  totalCount: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}

export function CoursePagination({
  currentPage,
  totalCount,
  pageSize,
  onPageChange,
  isLoading = false,
}: CoursePaginationProps) {
  const { t } = useI18n();
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  if (totalPages <= 1) return null;

  const startItem = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalCount);

  // Generate page numbers with ellipses for long lists
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) pages.push(i);
      }
      if (currentPage < totalPages - 2) pages.push("...");
      if (!pages.includes(totalPages)) pages.push(totalPages);
    }
    return pages;
  };

  const pages = getPageNumbers();

  return (
    <nav
      aria-label={t("landing.pagination.ariaLabel")}
      className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#e7e6e0] pt-6 sm:flex-row dark:border-[#2a3624]"
    >
      <span className="font-manrope text-xs font-medium text-[#7a7a72] dark:text-[#a0a597]">
        {t("landing.pagination.showing")} <span className="font-semibold text-[#292907] dark:text-[#ece9dd]">{startItem}</span>–
        <span className="font-semibold text-[#292907] dark:text-[#ece9dd]">{endItem}</span> {t("landing.pagination.of")}{" "}
        <span className="font-semibold text-[#292907] dark:text-[#ece9dd]">{totalCount}</span> {t("landing.pagination.courses")}
      </span>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1 || isLoading}
          className="flex h-9 items-center gap-1 rounded-full border border-[#babab4] px-3 font-manrope text-xs font-medium text-[#292907] transition-colors hover:border-[#d9a441] hover:text-[#d9a441] disabled:cursor-not-allowed disabled:opacity-30 dark:border-[#384330] dark:text-[#ece9dd] dark:hover:border-[#d9a441]"
          aria-label={t("landing.pagination.previousAria")}
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">{t("landing.pagination.prev")}</span>
        </button>

        {pages.map((p, idx) => {
          if (typeof p === "string") {
            return (
              <span
                key={`ellipsis-${idx}`}
                className="flex h-9 w-7 items-center justify-center font-manrope text-xs text-[#7a7a72] dark:text-[#a0a597]"
              >
                …
              </span>
            );
          }

          const isActive = p === currentPage;
          return (
            <button
              key={`page-${p}`}
              type="button"
              onClick={() => onPageChange(p)}
              disabled={isLoading}
              aria-current={isActive ? "page" : undefined}
              className={`flex h-9 w-9 items-center justify-center rounded-full font-manrope text-xs font-semibold transition-all ${
                isActive
                  ? "bg-[#d9a441] text-[#292907] shadow-xs"
                  : "border border-[#babab4] text-[#292907] hover:border-[#d9a441] hover:text-[#d9a441] dark:border-[#384330] dark:text-[#ece9dd] dark:hover:border-[#d9a441]"
              }`}
            >
              {p}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages || isLoading}
          className="flex h-9 items-center gap-1 rounded-full border border-[#babab4] px-3 font-manrope text-xs font-medium text-[#292907] transition-colors hover:border-[#d9a441] hover:text-[#d9a441] disabled:cursor-not-allowed disabled:opacity-30 dark:border-[#384330] dark:text-[#ece9dd] dark:hover:border-[#d9a441]"
          aria-label={t("landing.pagination.nextAria")}
        >
          <span className="hidden sm:inline">{t("landing.pagination.next")}</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </nav>
  );
}
