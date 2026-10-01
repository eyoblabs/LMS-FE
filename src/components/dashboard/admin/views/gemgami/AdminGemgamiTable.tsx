"use client";

import React from "react";
import { AdminGemgamiUser } from "@/types/admin/gemgami";
import { AdminGemgamiTableRow } from "./AdminGemgamiTableRow";
import { AdminGemgamiPagination } from "./AdminGemgamiPagination";
import { AdminGemgamiTableSkeleton } from "./AdminGemgamiTableSkeleton";
import { ShieldCheck } from "lucide-react";
import { useI18n } from "@/i18n";

interface AdminGemgamiTableProps {
  reviewers: AdminGemgamiUser[];
  isLoading: boolean;
  totalCount: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onManage: (reviewer: AdminGemgamiUser) => void;
}

export function AdminGemgamiTable({
  reviewers,
  isLoading,
  totalCount,
  currentPage,
  pageSize,
  onPageChange,
  onManage,
}: AdminGemgamiTableProps) {
  const { t } = useI18n();

  return (
    <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs overflow-hidden font-manrope">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF9F5] dark:bg-[#1E271B] border-b border-[#F0EFEA] dark:border-[#2A3424] text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] tracking-wider uppercase">
            <tr>
              <th className="px-5 py-3">{t("adminGemgami.table.reviewerName")}</th>
              <th className="px-5 py-3">{t("adminGemgami.table.contact")}</th>
              <th className="px-5 py-3">{t("adminGemgami.table.specialization")}</th>
              <th className="px-5 py-3">{t("adminGemgami.table.status")}</th>
              <th className="px-5 py-3">{t("adminGemgami.table.appointedDate")}</th>
              <th className="px-5 py-3 text-right">{t("adminGemgami.table.actions")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EFEA] dark:divide-[#2A3424]">
            {isLoading ? (
              <AdminGemgamiTableSkeleton rows={reviewers.length > 0 ? Math.min(reviewers.length, pageSize) : 6} />
            ) : reviewers.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-[#7A8272] dark:text-[#9DA694]">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <ShieldCheck className="w-8 h-8 text-gray-400" />
                    <p className="font-semibold text-sm text-[#292907] dark:text-[#ECE9DD]">
                      {t("adminGemgami.table.empty")}
                    </p>
                    <p className="text-xs">{t("adminGemgami.table.emptyHint")}</p>
                  </div>
                </td>
              </tr>
            ) : (
              reviewers.map((reviewer) => (
                <AdminGemgamiTableRow
                  key={reviewer.id}
                  reviewer={reviewer}
                  onManage={onManage}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      <AdminGemgamiPagination
        currentPage={currentPage}
        totalCount={totalCount}
        pageSize={pageSize}
        onPageChange={onPageChange}
        isLoading={isLoading}
      />
    </div>
  );
}
