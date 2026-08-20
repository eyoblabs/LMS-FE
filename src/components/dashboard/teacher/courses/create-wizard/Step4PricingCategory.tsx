"use client";

import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface Step4PricingCategoryProps {
  category: string;
  associatedProgram: string;
  pricingType: "free" | "paid" | "sponsored";
  price: string;
  enrollmentMode: string;
  onChange: (key: string, value: string) => void;
}

export function Step4PricingCategory({
  category,
  associatedProgram,
  pricingType,
  price,
  enrollmentMode,
  onChange,
}: Step4PricingCategoryProps) {
  return (
    <div className="space-y-5 max-h-[55vh] overflow-y-auto pr-1">
      {/* Row 1: Category & Associated Program */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E]">Category</Label>
          <select
            value={category}
            onChange={(e) => onChange("category", e.target.value)}
            className="w-full h-10 px-3 py-2 bg-[#FCFCFA] border border-[#C9D1B9] rounded-xl text-xs font-semibold text-[#292907] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
          >
            <option value="ቅኔ ቤት">ቅኔ ቤት</option>
            <option value="ዜማ ቤት">ዜማ ቤት</option>
            <option value="መጽሐፍ ቤት">መጽሐፍ ቤት</option>
            <option value="ቋንቋ ቤት">ቋንቋ ቤት</option>
            <option value="ነገረ መለኮት">ነገረ መለኮት</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E]">Associated program</Label>
          <select
            value={associatedProgram}
            onChange={(e) => onChange("associatedProgram", e.target.value)}
            className="w-full h-10 px-3 py-2 bg-[#FCFCFA] border border-[#C9D1B9] rounded-xl text-xs font-semibold text-[#292907] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
          >
            <option value="none">None — standalone course</option>
            <option value="qene-l1">ቅኔ ቤት — Level 1 Certificate</option>
            <option value="geez-l1">Ge&apos;ez Language & Literature</option>
          </select>
        </div>
      </div>

      {/* Row 2: Pricing Pills */}
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#38452E]">Pricing</Label>
        <div className="flex flex-wrap gap-2.5">
          {(
            [
              { key: "free", label: "Free" },
              { key: "paid", label: "Paid" },
              { key: "sponsored", label: "Sponsored / Scholarship" },
            ] as const
          ).map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => onChange("pricingType", p.key)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                pricingType === p.key
                  ? "bg-[#E0ECD7] border-[#819E71] text-[#30402C]"
                  : "bg-white border-[#E8E6DC] text-[#565950] hover:bg-[#FAF9F3]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Row 3: Price & Enrollment Mode */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E]">Price (ETB)</Label>
          <Input
            type="number"
            value={pricingType === "free" ? "0.00" : price}
            disabled={pricingType === "free"}
            onChange={(e) => onChange("price", e.target.value)}
            placeholder="0.00"
            className="h-10 bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C] disabled:bg-gray-100 disabled:text-gray-400"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E]">Enrollment mode</Label>
          <select
            value={enrollmentMode}
            onChange={(e) => onChange("enrollmentMode", e.target.value)}
            className="w-full h-10 px-3 py-2 bg-[#FCFCFA] border border-[#C9D1B9] rounded-xl text-xs font-semibold text-[#292907] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
          >
            <option value="Self-paced">Self-paced</option>
            <option value="Cohort-based / Scheduled">Cohort-based / Scheduled</option>
            <option value="Instructor-led">Instructor-led</option>
          </select>
        </div>
      </div>
    </div>
  );
}
