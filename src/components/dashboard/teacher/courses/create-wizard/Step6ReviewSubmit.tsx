"use client";

import React from "react";
import { BookOpen, Check, Users, AlertTriangle, Star } from "lucide-react";

interface Step6ReviewSubmitProps {
  method: "self-service" | "assisted";
  programType: "long-term" | "short";
  confirmed: boolean;
  onConfirmChange: (checked: boolean) => void;
}

const miniWorkflow = [
  { key: "draft", label: "Draft", isCurrent: true },
  { key: "submit", label: "Submit" },
  { key: "review", label: "Gemgami Review" },
  { key: "revision", label: "Revision" },
  { key: "approved", label: "Approved" },
  { key: "published", label: "Published", isStar: true },
];

export function Step6ReviewSubmit({
  method,
  programType,
  confirmed,
  onConfirmChange,
}: Step6ReviewSubmitProps) {
  return (
    <div className="space-y-5">
      {/* Review Box */}
      <div className="bg-[#FAF9F3] border border-[#E8E6DC] rounded-2xl p-5 space-y-3">
        <h4 className="text-xs font-bold text-[#292907] uppercase tracking-wider">
          Review before submitting
        </h4>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <span className="text-[#77796E] block mb-0.5">Publishing method</span>
            <b className="text-[#292907]">
              {method === "self-service" ? "Self-Service Publishing" : "Assisted Publishing"}
            </b>
          </div>
          <div>
            <span className="text-[#77796E] block mb-0.5">Program type</span>
            <b className="text-[#292907]">
              {programType === "long-term" ? "Long-Term Traditional Program" : "Short Course"}
            </b>
          </div>
        </div>
      </div>

      <p className="text-xs text-[#77796E] font-medium leading-relaxed">
        Your course will be saved as a draft. Once you finish building it in the Course Builder, submit it for Gemgami review — you cannot publish directly.
      </p>

      {/* Mini Workflow Tracker */}
      <div className="bg-[#FAF9F3] border border-[#E8E6DC] rounded-2xl p-4 overflow-x-auto">
        <div className="flex items-center justify-between min-w-[500px] px-2">
          {miniWorkflow.map((item, idx) => {
            const isLast = idx === miniWorkflow.length - 1;
            return (
              <React.Fragment key={item.key}>
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs transition-all ${
                      item.isCurrent
                        ? "border-2 border-[#283C25] bg-[#EFF4EA] text-[#283C25] font-bold"
                        : "border border-[#D8D8CC] bg-white text-[#77796E]"
                    }`}
                  >
                    {item.key === "draft" ? (
                      <BookOpen className="w-4 h-4 text-[#283C25]" />
                    ) : item.key === "review" ? (
                      <Users className="w-3.5 h-3.5" />
                    ) : item.key === "revision" ? (
                      <AlertTriangle className="w-3.5 h-3.5" />
                    ) : item.isStar ? (
                      <Star className="w-3.5 h-3.5" />
                    ) : (
                      <Check className="w-3.5 h-3.5" />
                    )}
                  </div>
                  <span className="text-[11px] font-bold text-[#292907] whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
                {!isLast && <div className="flex-1 h-px bg-[#D8D8CC] mx-2 -mt-4" />}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Canonical Confirmation Checkbox */}
      <label className="flex items-start gap-2.5 text-xs text-[#292907] font-semibold cursor-pointer pt-1">
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(e) => onConfirmChange(e.target.checked)}
          className="mt-0.5 w-4 h-4 accent-[#283C25] rounded cursor-pointer shrink-0"
        />
        <span>I confirm this content follows Orthodox Tewahedo canonical and theological standards.</span>
      </label>
    </div>
  );
}
