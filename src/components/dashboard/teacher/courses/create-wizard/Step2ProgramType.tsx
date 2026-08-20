"use client";

import React from "react";
import { BookOpen, HelpCircle } from "lucide-react";

interface Step2ProgramTypeProps {
  value: "long-term" | "short";
  onChange: (val: "long-term" | "short") => void;
}

export function Step2ProgramType({ value, onChange }: Step2ProgramTypeProps) {
  return (
    <div className="space-y-4">
      <p className="text-xs text-[#77796E] font-medium leading-relaxed">
        Is this a multi-year traditional program or a short course?
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Card 1: Long-Term Traditional */}
        <div
          onClick={() => onChange("long-term")}
          className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
            value === "long-term"
              ? "border-[#7C976A] bg-[#EFF4EA] shadow-xs"
              : "border-[#E8E6DC] bg-white hover:border-[#C9D1B9]"
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-[#FDF6E2] text-[#D9A441] border border-[#F5E4B3] flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm font-bricolage text-[#292907]">
              Long-Term Traditional Program
            </h3>
            <p className="text-xs text-[#77796E] font-medium leading-relaxed mt-1.5">
              e.g. ቋንቋ ቤት, ዜማ ቤት, ቅኔ ቤት, መጽሐፍ ቤት. Requires admission approval, entrance assessment, mandatory live teaching and oral exams.
            </p>
          </div>
        </div>

        {/* Card 2: Short Course */}
        <div
          onClick={() => onChange("short")}
          className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
            value === "short"
              ? "border-[#7C976A] bg-[#EFF4EA] shadow-xs"
              : "border-[#E8E6DC] bg-white hover:border-[#C9D1B9]"
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-[#FDF6E2] text-[#D9A441] border border-[#F5E4B3] flex items-center justify-center">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm font-bricolage text-[#292907]">
              Short Course
            </h3>
            <p className="text-xs text-[#77796E] font-medium leading-relaxed mt-1.5">
              e.g. ነገረ ክርስቶስ, ስነ ምግባር, Ge&apos;ez Language. Free or paid, self-paced or scheduled, with recorded lessons and digital certificates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
