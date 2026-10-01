"use client";

import React from "react";
import { AdminPortalUser } from "@/types/admin/adminUser";
import { AdminAdminsTableRow } from "./AdminAdminsTableRow";
import { AdminAdminsPagination } from "./AdminAdminsPagination";
import { AdminAdminsTableSkeleton } from "./AdminAdminsTableSkeleton";
import { ShieldAlert } from "lucide-react";
import { useI18n } from "@/i18n";

interface AdminAdminsTableProps {
  admins: AdminPortalUser[];
  isLoading: boolean;
  totalCount: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onManage: (adminUser: AdminPortalUser) => void;
}

export function AdminAdminsTable({
  admins,
  isLoading,
  totalCount,
  currentPage,
  pageSize,
  onPageChange,
  onManage,
}: AdminAdminsTableProps) {
  const { t } = useI18n();

  return (
    <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs overflow-hidden font-manrope">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF9F5] dark:bg-[#1E271B] border-b border-[#F0EFEA] dark:border-[#2A3424] text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] tracking-wider uppercase">
            <tr>
              <th className="px-5 py-3">{t("adminAdmins.table.administrator")}</th>
              <th className="px-5 py-3">{t("adminAdmins.table.contact")}</th>
              <th className="px-5 py-3">{t("adminAdmins.table.privilegeLevel")}</th>
              <th className="px-5 py-3">{t("adminAdmins.table.status")}</th>
              <th className="px-5 py-3">{t("adminAdmins.table.provisionedDate")}</th>
              <th className="px-5 py-3 text-right">{t("adminAdmins.table.actions")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EFEA] dark:divide-[#2A3424]">
            {isLoading ? (
              <AdminAdminsTableSkeleton rows={admins.length > 0 ? Math.min(admins.length, pageSize) : 6} />
            ) : admins.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-[#7A8272] dark:text-[#9DA694]">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <ShieldAlert className="w-8 h-8 text-gray-400" />
                    <p className="font-semibold text-sm text-[#292907] dark:text-[#ECE9DD]">
                      {t("adminAdmins.table.empty")}
                    </p>
                    <p className="text-xs">{t("adminAdmins.table.emptyHint")}</p>
                  </div>
                </td>
              </tr>
            ) : (
              admins.map((adminUser) => (
                <AdminAdminsTableRow
                  key={adminUser.id}
                  adminUser={adminUser}
                  onManage={onManage}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      <AdminAdminsPagination
        currentPage={currentPage}
        totalCount={totalCount}
        pageSize={pageSize}
        onPageChange={onPageChange}
        isLoading={isLoading}
      />
    </div>
  );
}
