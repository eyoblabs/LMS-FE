"use client";

import React from "react";
import { AdminTourStep } from "./adminTourSteps";
import { Rect } from "./AdminTourSpotlight";
import { cn } from "@/lib/utils";

interface AdminTourCardProps {
  step: AdminTourStep;
  stepIndex: number;
  totalSteps: number;
  rect: Rect | null;
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
  onGoTo: (index: number) => void;
}

export function AdminTourCard({
  step,
  stepIndex,
  totalSteps,
  rect,
  onNext,
  onBack,
  onSkip,
  onGoTo,
}: AdminTourCardProps) {
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === totalSteps - 1;
  const isMobile = typeof window !== "undefined" && window.innerWidth < 640;

  const width = isMobile ? Math.min(320, window.innerWidth - 32) : 360;
  let cardStyle: React.CSSProperties = {};

  if (!rect || isMobile) {
    cardStyle = {
      position: "fixed",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: `${width}px`,
    };
  } else {
    const below = rect.top + rect.height + 14;
    const fitsBelow = below + 220 <= window.innerHeight;
    const top = fitsBelow ? below : Math.max(16, rect.top - 230);
    const center = rect.left + rect.width / 2 - width / 2;
    const left = Math.min(Math.max(16, center), window.innerWidth - width - 16);

    cardStyle = {
      position: "fixed",
      top: `${top}px`,
      left: `${left}px`,
      width: `${width}px`,
    };
  }

  return (
    <div
      style={cardStyle}
      className="z-[10001] pointer-events-auto bg-white dark:bg-[#1A2216] border border-[#E8E6DC] dark:border-[#2E3B27] rounded-2xl shadow-2xl p-5 font-manrope animate-in fade-in duration-200"
    >
      {/* DOT CHAIN */}
      <div className="flex items-center gap-1.5 mb-3">
        {Array.from({ length: totalSteps }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onGoTo(i)}
            aria-label={`Go to step ${i + 1}`}
            className={cn(
              "h-1.5 rounded-full transition-all cursor-pointer",
              i === stepIndex
                ? "w-6 bg-[#283C25] dark:bg-[#D9A441]"
                : i < stepIndex
                ? "w-2 bg-[#7B8573] dark:bg-[#5A6E4F]"
                : "w-2 bg-gray-200 dark:bg-[#2F3A29]"
            )}
          />
        ))}
      </div>

      <div className="flex items-center justify-between mb-1.5 text-[11px] text-[#7A8272] dark:text-[#A8AB9D]">
        <span className="font-semibold uppercase tracking-wider">Step {stepIndex + 1} of {totalSteps}</span>
        <button
          type="button"
          onClick={onSkip}
          className="text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors cursor-pointer"
        >
          Skip tour
        </button>
      </div>

      <h3 className="text-sm font-bold text-[#1E281C] dark:text-white font-bricolage">
        {step.title}
      </h3>
      <p className="mt-1.5 text-xs text-[#525E4C] dark:text-[#CBD5E1] leading-relaxed">
        {step.body}
      </p>

      {/* FOOTER ACTIONS */}
      <div className="mt-4 pt-3 border-t border-[#F0EFEA] dark:border-[#2A3624] flex items-center justify-between">
        <span className="text-[10px] text-gray-400">Esc to exit · Arrows to move</span>
        <div className="flex items-center gap-2">
          {!isFirst && (
            <button
              type="button"
              onClick={onBack}
              className="px-3 py-1.5 text-xs font-semibold text-[#304831] dark:text-[#C5D6C1] hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
            >
              Back
            </button>
          )}
          <button
            type="button"
            onClick={onNext}
            className="px-4 py-1.5 text-xs font-bold bg-[#243722] hover:bg-[#1A2A19] dark:bg-[#D9A441] dark:hover:bg-[#C29135] text-white dark:text-[#182014] rounded-lg transition-colors cursor-pointer shadow-xs"
          >
            {isLast ? "Get Started" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
