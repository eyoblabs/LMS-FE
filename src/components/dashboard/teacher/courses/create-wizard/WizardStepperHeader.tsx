"use client";

import React from "react";
import { X, Check } from "lucide-react";

interface WizardStepperHeaderProps {
  currentStep: number;
  onClose: () => void;
}

const steps = [
  { step: 1, label: "Method" },
  { step: 2, label: "Program Type" },
  { step: 3, label: "Basic Info" },
  { step: 4, label: "Pricing & Category" },
  { step: 5, label: "Media & SEO" },
];

export function WizardStepperHeader({ currentStep, onClose }: WizardStepperHeaderProps) {
  const progressPercent = ((currentStep - 1) / (steps.length - 1)) * 100;

  return (
    <div className="p-6 pb-4 border-b border-[#EFEEE7] space-y-4">
      {/* Title & Close */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold font-bricolage text-[#292907]">
          Create a New Course
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Steps Indicator */}
      <div className="flex items-center justify-between overflow-x-auto gap-2 py-1">
        {steps.map((s, idx) => {
          const isDone = currentStep > s.step;
          const isCurrent = currentStep === s.step;
          const isLast = idx === steps.length - 1;

          return (
            <React.Fragment key={s.step}>
              <div className="flex items-center gap-2 shrink-0">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    isDone
                      ? "bg-[#283C25] text-white"
                      : isCurrent
                      ? "bg-[#283C25] text-white ring-4 ring-[#283C25]/15"
                      : "bg-[#EBEAE4] text-[#77796E]"
                  }`}
                >
                  {isDone ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : s.step}
                </div>
                <span
                  className={`text-xs font-bold whitespace-nowrap ${
                    isCurrent || isDone ? "text-[#292907]" : "text-[#77796E]"
                  }`}
                >
                  {s.label}
                </span>
              </div>

              {!isLast && <div className="flex-1 h-px bg-[#E8E6DC] min-w-4 mx-1" />}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
