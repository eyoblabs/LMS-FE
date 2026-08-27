"use client";

import { X, Loader2 } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { useI18n } from "@/i18n";

export interface FeeFormState {
  id?: string;
  amount: string;
  currency: string;
  dueDate: string;
  isActive: boolean;
}

interface FeeScheduleModalProps {
  form: FeeFormState;
  saving: boolean;
  onClose: () => void;
  onChangeForm: (form: FeeFormState) => void;
  onSave: () => Promise<void>;
}

export const FeeScheduleModal = ({
  form,
  saving,
  onClose,
  onChangeForm,
  onSave,
}: FeeScheduleModalProps) => {
  const { t } = useI18n();
  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
              {form.id ? t("fees.editEyebrow") : t("fees.newEyebrow")}
            </span>
            <h2 className="text-lg font-bold font-bricolage text-[#292907]">
              {form.id ? t("fees.editFeeSchedule") : t("fees.addFeeCta")}
            </h2>
          </div>
          <button
            type="button"
            className="text-gray-400 hover:text-gray-600 cursor-pointer"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("fees.amount")}</label>
              <input
                type="number"
                step="0.01"
                min={0}
                value={form.amount}
                onChange={(e) => onChangeForm({ ...form, amount: e.target.value })}
                placeholder={t("fees.amountPlaceholder")}
                className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("fees.currency")}</label>
              <select
                value={form.currency}
                onChange={(e) => onChangeForm({ ...form, currency: e.target.value })}
                className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
              >
                <option value="ETB">ETB</option>
                <option value="USD">USD</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("fees.dueDateOptional")}</label>
            <input
              type="date"
              value={form.dueDate}
              onChange={(e) => onChangeForm({ ...form, dueDate: e.target.value })}
              className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
            />
          </div>
          <label className="flex items-center gap-2 text-xs font-bold text-[#38452E] cursor-pointer">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => onChangeForm({ ...form, isActive: e.target.checked })}
              className="rounded accent-[#30402C]"
            />
            {t("fees.activeSchedule")}
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              className="px-4 py-2 border border-[#D8D8CC] rounded-lg text-xs font-bold text-[#38452E] hover:bg-gray-50 transition-colors cursor-pointer"
              onClick={onClose}
            >
              {t("fees.cancel")}
            </button>
            <button
              type="button"
              className="px-4 py-2 bg-[#30402C] text-white rounded-lg text-xs font-bold hover:bg-[#42563A] transition-colors disabled:opacity-50 flex items-center gap-1 cursor-pointer"
              disabled={saving || !form.amount}
              onClick={onSave}
            >
              {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {t("fees.saveSchedule")}
            </button>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}
