"use client";

import React from "react";
import { Wallet, Pencil, Trash2 } from "lucide-react";
import { FeeSchedule } from "@/types/teacher";
import { useI18n } from "@/i18n";

interface FeeCardItemProps {
  fee: FeeSchedule;
  onEdit: (fee: FeeSchedule) => void;
  onDelete: (fee: FeeSchedule) => void;
}

export function FeeCardItem({ fee, onEdit, onDelete }: FeeCardItemProps) {
  const { t } = useI18n();
  const displayAmount = (fee.amount / 100).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="bg-white border border-[#E8E6DC] rounded-xl p-5 flex flex-col justify-between space-y-4 hover:border-[#D6DCBF] transition-all">
      <div>
        <div className="flex justify-between items-start gap-2 mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FAF9F3] border border-[#E8E6DC] flex items-center justify-center">
              <Wallet className="w-4 h-4 text-[#30402C]" />
            </div>
            <div>
              <h3 className="font-bold text-base font-bricolage text-[#292907] leading-tight">
                {displayAmount} {fee.currency || "ETB"}
              </h3>
              <span className="text-[10px] text-[#77796E] uppercase font-bold">{t("fees.name")}</span>
            </div>
          </div>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
              fee.isActive ? "bg-[#E0ECD7] text-[#477337]" : "bg-[#EBEAE4] text-[#6C6C64]"
            }`}
          >
            {fee.isActive ? t("fees.statusActive") : t("fees.statusInactive")}
          </span>
        </div>
        {fee.dueDate && (
          <p className="text-xs text-[#77796E] font-medium mt-2">
            {t("fees.dueDate", { date: new Date(fee.dueDate).toLocaleDateString() })}
          </p>
        )}
      </div>

      <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#F2F1EA]">
        <button
          type="button"
          className="px-3 py-1.5 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-md hover:bg-gray-50 transition-colors flex items-center gap-1 cursor-pointer"
          onClick={() => onEdit(fee)}
        >
          <Pencil className="w-3 h-3" />
          {t("fees.edit")}
        </button>
        <button
          type="button"
          className="px-3 py-1.5 bg-white border border-[#F0C8C0] text-[#A33A2C] font-bold text-xs rounded-md hover:bg-[#FDF3F1] transition-colors flex items-center gap-1 cursor-pointer"
          onClick={() => onDelete(fee)}
        >
          <Trash2 className="w-3 h-3" />
          {t("fees.delete")}
        </button>
      </div>
    </div>
  );
}
