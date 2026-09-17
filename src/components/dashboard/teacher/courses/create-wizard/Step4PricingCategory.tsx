"use client";

import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/i18n";

interface Step4PricingCategoryProps {
  category: string;
  associatedProgram: string;
  pricingType: "free" | "paid" | "sponsored";
  price: string;
  currency: string;
  enrollmentMode: string;
  onChange: (key: string, value: string) => void;
}

export function Step4PricingCategory({
  category,
  associatedProgram,
  pricingType,
  price,
  currency,
  enrollmentMode,
  onChange,
}: Step4PricingCategoryProps) {
  const { t } = useI18n();
  return (
    <div className="space-y-5 max-h-[55vh] overflow-y-auto pr-1">
      {/* Row 1: Category & Associated Program */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">{t("courseCreation.categoryLabel")}</Label>
          <select
            value={category}
            onChange={(e) => onChange("category", e.target.value)}
            className="w-full h-10 px-3 py-2 bg-[#FCFCFA] dark:bg-[#1E261B] border border-[#C9D1B9] dark:border-[#2A3624] rounded-xl text-xs font-semibold text-[#292907] dark:text-[#F8F7F0] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
          >
            <option value="ቅኔ ቤት">ቅኔ ቤት</option>
            <option value="ዜማ ቤት">ዜማ ቤት</option>
            <option value="መጽሐፍ ቤት">መጽሐፍ ቤት</option>
            <option value="ቋንቋ ቤት">ቋንቋ ቤት</option>
            <option value="ነገረ መለኮት">ነገረ መለኮት</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">{t("courseCreation.programLabel")}</Label>
          <select
            value={associatedProgram}
            onChange={(e) => onChange("associatedProgram", e.target.value)}
            className="w-full h-10 px-3 py-2 bg-[#FCFCFA] dark:bg-[#1E261B] border border-[#C9D1B9] dark:border-[#2A3624] rounded-xl text-xs font-semibold text-[#292907] dark:text-[#F8F7F0] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
          >
            <option value="none">{t("courseCreation.noneProgram")}</option>
            <option value="qene-l1">ቅኔ ቤት — Level 1 Certificate</option>
            <option value="geez-l1">Ge&apos;ez Language & Literature</option>
          </select>
        </div>
      </div>

      {/* Row 2: Pricing Pills */}
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">{t("courseCreation.pricingTypeLabel")}</Label>
        <div className="flex flex-wrap gap-2.5">
          {(
            [
              { key: "free", label: t("courseCreation.freeLabel") },
              { key: "paid", label: t("courseCreation.paidLabel") },
              { key: "sponsored", label: t("courseCreation.sponsoredLabel") },
            ] as const
          ).map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => onChange("pricingType", p.key)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                pricingType === p.key
                  ? "bg-[#E0ECD7] dark:bg-[#253320] border-[#819E71] dark:border-[#4E6B40] text-[#30402C] dark:text-[#A3C982]"
                  : "bg-white dark:bg-[#182015] border-[#E8E6DC] dark:border-[#2A3624] text-[#565950] dark:text-[#9CA3AF] hover:bg-[#FAF9F3] dark:hover:bg-[#1E261B]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Row 3: Price & Currency */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">{t("courseCreation.priceLabel")}</Label>
          <Input
            type="number"
            value={pricingType === "free" ? "0.00" : price}
            disabled={pricingType === "free"}
            onChange={(e) => onChange("price", e.target.value)}
            placeholder="0.00"
            className="h-10 bg-[#FCFCFA] dark:bg-[#1E261B] border-[#C9D1B9] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] text-xs font-medium focus-visible:ring-[#30402C] disabled:bg-gray-100 dark:disabled:bg-[#131811] disabled:text-gray-400 dark:disabled:text-gray-600"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">{t("courseCreation.currencyLabel")}</Label>
          <select
            value={currency}
            disabled={pricingType !== "paid"}
            onChange={(e) => onChange("currency", e.target.value)}
            className="w-full h-10 px-3 py-2 bg-[#FCFCFA] dark:bg-[#1E261B] border border-[#C9D1B9] dark:border-[#2A3624] rounded-xl text-xs font-semibold text-[#292907] dark:text-[#F8F7F0] focus:outline-none focus:ring-2 focus:ring-[#30402C] disabled:bg-gray-100 dark:disabled:bg-[#131811] disabled:text-gray-400 dark:disabled:text-gray-600"
          >
            <option value="ETB">ETB — Br (Ethiopian Birr)</option>
            <option value="USD">USD — $ (US Dollar)</option>
          </select>
        </div>
      </div>

      {/* Row 4: Enrollment Mode */}
      <div className="space-y-1.5">
        <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">{t("courseCreation.enrollmentModeLabel")}</Label>
        <select
          value={enrollmentMode}
          onChange={(e) => onChange("enrollmentMode", e.target.value)}
          className="w-full h-10 px-3 py-2 bg-[#FCFCFA] dark:bg-[#1E261B] border border-[#C9D1B9] dark:border-[#2A3624] rounded-xl text-xs font-semibold text-[#292907] dark:text-[#F8F7F0] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
        >
          <option value="Self-paced">{t("courseCreation.selfPacedLabel")}</option>
          <option value="Cohort-based / Scheduled">{t("courseCreation.cohortBasedLabel")}</option>
          <option value="Instructor-led">{t("courseCreation.instructorLedLabel")}</option>
        </select>
      </div>
    </div>
  );
}
