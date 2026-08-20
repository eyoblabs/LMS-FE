"use client";

import React from "react";
import { Check, Star } from "lucide-react";

interface CourseBuilderWorkflowStepperProps {
  currentStage?: "draft" | "submit" | "review" | "revision" | "approved" | "published";
}

const steps = [
  { key: "draft", label: "Draft" },
  { key: "submit", label: "Submit" },
  { key: "review", label: "Gemgami Review" },
  { key: "revision", label: "Revision" },
  { key: "approved", label: "Approved" },
  { key: "published", label: "Published", isStar: true },
];

export const CourseBuilderWorkflowStepper = ({
  currentStage = "published",
}: CourseBuilderWorkflowStepperProps) => {
  return (
    <div className="bg-white border border-[#E8E6DC] rounded-2xl p-6 shadow-xs overflow-x-auto">
      <div className="flex items-center justify-between min-w-[620px] max-w-4xl mx-auto px-4">
        {steps.map((step, idx) => {
          const isLast = idx === steps.length - 1;
          return (
            <React.Fragment key={step.key}>
              {/* Step Circle & Label */}
              <div className="flex flex-col items-center gap-2 relative">
                <div className="w-10 h-10 rounded-full border-2 border-[#526B43] bg-white flex items-center justify-center text-[#526B43] transition-all">
                  {step.isStar ? (
                    <Star className="w-4 h-4 text-[#51ac1d] stroke-[2]" />
                  ) : (
                    <Check className="w-4 h-4 text-[#58c01c] stroke-[2.5]" />
                  )}
                </div>
                <span className="text-xs font-bold text-[#292907] whitespace-nowrap">
                  {step.label}
                </span>
              </div>

              {/* Connecting Line */}
              {!isLast && (
                <div className="flex-1 h-0.5 bg-[#526B43] mx-3 -mt-6 rounded-full" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
