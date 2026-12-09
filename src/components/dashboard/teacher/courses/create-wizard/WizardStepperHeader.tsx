"use client";

import React from "react";
import { X, Check } from "lucide-react";
import { useI18n } from "@/i18n";

interface WizardStepperHeaderProps {
  currentStep: number;
  method: "self-service" | "assisted";
  onClose: () => void;
  isSimpleMode?: boolean;
}

export function WizardStepperHeader({
  currentStep,
  method,
  onClose,
  isSimpleMode = false,
}: WizardStepperHeaderProps) {
  const { t } = useI18n();

  const steps =
    method === "assisted"
      ? [
          { step: 1, label: t("courseCreation.stepMethod") },
          { step: 2, label: t("courseCreation.stepAssistedMaterials") },
          { step: 3, label: t("courseCreation.stepAssistedReview") },
        ]
      : [
          { step: 1, label: t("courseCreation.stepMethod") },
          { step: 2, label: t("courseCreation.stepProgramType") },
          { step: 3, label: t("courseCreation.stepBasicInfo") },
          { step: 4, label: t("courseCreation.stepPricingCategory") },
          {
            step: 5,
            label: isSimpleMode
              ? t("simpleTeacherToday.simpleCoverStepLabel")
              : t("courseCreation.stepMediaSeo"),
          },
        ];

  return (
    <div className="p-6 pb-4 border-b border-[#EFEEE7] dark:border-[#2A3624] space-y-4 bg-white dark:bg-[#151C12]">
      {/* Title & Close */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold font-bricolage text-[#292907] dark:text-[#F8F7F0]">
          {t("courseCreation.wizardTitle")}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors cursor-pointer"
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
                      ? "bg-[#30402C] dark:bg-[#3D5237] text-white"
                      : isCurrent
                      ? "bg-[#30402C] dark:bg-[#3D5237] text-white ring-4 ring-[#30402C]/15 dark:ring-[#3D5237]/30"
                      : "bg-[#EBEAE4] dark:bg-[#253220] text-[#77796E] dark:text-[#9CA3AF]"
                  }`}
                >
                  {isDone ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : s.step}
                </div>
                <span
                  className={`text-xs font-bold whitespace-nowrap ${
                    isCurrent || isDone ? "text-[#292907] dark:text-[#F8F7F0]" : "text-[#77796E] dark:text-[#9CA3AF]"
                  }`}
                >
                  {s.label}
                </span>
              </div>

              {!isLast && <div className="flex-1 h-px bg-[#E8E6DC] dark:bg-[#2A3624] min-w-4 mx-1" />}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
