"use client";

import React from "react";
import { Check, Star } from "lucide-react";
import { LIFECYCLE_STAGES, LifecycleStage } from "../courses/courseLifecycle";

interface CourseBuilderWorkflowStepperProps {
  /** Current stage of THIS course. Omit to render the neutral educational pipeline. */
  currentStage?: LifecycleStage;
}

export const CourseBuilderWorkflowStepper = ({
  currentStage,
}: CourseBuilderWorkflowStepperProps) => {
  const currentIndex = currentStage
    ? LIFECYCLE_STAGES.findIndex((s) => s.key === currentStage)
    : -1;

  return (
    <nav
      aria-label="Publishing workflow"
      className="bg-[#FAF9F5] dark:bg-[#1A2317] border border-[#E8E6DC] dark:border-[#333E2E] rounded-2xl p-5 sm:p-6 shadow-xs overflow-x-auto"
    >
      <div className="flex items-start min-w-155 max-w-4xl mx-auto px-2">
        {LIFECYCLE_STAGES.map((step, idx) => {
          const isLast = idx === LIFECYCLE_STAGES.length - 1;
          const isDone = currentIndex > -1 && idx < currentIndex;
          const isCurrent = idx === currentIndex;
          // Revision is an attention state — terracotta accent instead of gold.
          const isRevisionCurrent = isCurrent && step.key === "revision";
          const accentBorder = isRevisionCurrent ? "border-[#BF6A50]" : "border-[#D9A441]";
          const accentRing = isRevisionCurrent ? "ring-[#BF6A50]/15" : "ring-[#D9A441]/20";
          const accentDot = isRevisionCurrent ? "bg-[#BF6A50]" : "bg-[#D9A441]";
          const accentLabel = isRevisionCurrent ? "text-[#9A5016]" : "text-[#916818]";

          return (
            <React.Fragment key={step.key}>
              {/* Step circle + label */}
              <div
                className="flex flex-col items-center gap-2 shrink-0"
                aria-current={isCurrent ? "step" : undefined}
              >
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 flex items-center justify-center bg-white dark:bg-[#20291D] transition-all ${
                    isDone
                      ? "border-[#40572D]"
                      : isCurrent
                        ? `${accentBorder} ring-4 ${accentRing}`
                        : "border-[#E8E6DC] dark:border-[#384232]"
                  }`}
                >
                  {isDone ? (
                    isLast ? (
                      <Star className="w-4 h-4 text-[#40572D] fill-[#40572D]" />
                    ) : (
                      <Check className="w-4 h-4 text-[#40572D] stroke-[2.5]" />
                    )
                  ) : isCurrent ? (
                    <span className={`w-3 h-3 rounded-full ${accentDot}`} />
                  ) : isLast && currentIndex === -1 ? (
                    <Star className="w-4 h-4 text-[#A1A397]" />
                  ) : isLast ? (
                    <div className="w-full h-full rounded-full flex items-center justify-center ring-4 ring-[#40572D]/15">
                      <Star className="w-4 h-4 text-[#40572D]" />
                    </div>
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-[#D8D8CC] dark:bg-[#434E3E]" />
                  )}
                </div>
                <span
                  className={`text-[11px] whitespace-nowrap ${
                    isCurrent
                      ? `font-bold ${accentLabel}`
                      : isDone
                        ? "font-semibold text-[#40572D] dark:text-[#A3BE8C]"
                        : "font-medium text-[#77796E] dark:text-[#A1A397]"
                  }`}
                >
                  {step.label}
                </span>
              </div>

              {/* Connector line */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={`flex-1 h-0.5 rounded-full mx-2 sm:mx-3 mt-[18px] sm:mt-5 transition-colors ${
                    currentIndex > idx ? "bg-[#40572D]" : "bg-[#E8E6DC] dark:bg-[#384232]"
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
      {/* Screen-reader summary */}
      <p className="sr-only">
        {currentStage
          ? `This course is currently at the "${LIFECYCLE_STAGES[currentIndex]?.label}" stage.`
          : "Courses move from draft through Gemgami review before being published."}
      </p>
    </nav>
  );
};
