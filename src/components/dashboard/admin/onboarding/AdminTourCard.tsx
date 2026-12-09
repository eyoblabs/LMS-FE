"use client";

import React from "react";
import { AdminTourStep } from "./adminTourSteps";
import { Rect } from "./AdminTourSpotlight";
import { useI18n } from "@/i18n";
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
  const { t } = useI18n();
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
    const pad = 6;
    const estCardHeight = 240;
    const gap = 16;
    const viewportPad = 16;

    const spotLeft = Math.max(0, rect.left - pad);
    const spotTop = Math.max(0, rect.top - pad);
    const spotWidth = typeof window !== "undefined" ? Math.min(window.innerWidth - spotLeft, rect.width + pad * 2) : rect.width + pad * 2;
    const spotHeight = typeof window !== "undefined" ? Math.min(window.innerHeight - spotTop, rect.height + pad * 2) : rect.height + pad * 2;
    const spotRight = spotLeft + spotWidth;
    const spotBottom = spotTop + spotHeight;

    const spaceRight = typeof window !== "undefined" ? window.innerWidth - spotRight - viewportPad : 0;
    const spaceLeft = spotLeft - viewportPad;
    const spaceBelow = typeof window !== "undefined" ? window.innerHeight - spotBottom - viewportPad : 0;
    const spaceAbove = spotTop - viewportPad;

    const isTall = spotHeight > 300 || (typeof window !== "undefined" && spotHeight > window.innerHeight * 0.45);

    let top = 0;
    let left = 0;

    if (isTall) {
      if (spaceRight >= width + gap) {
        left = spotRight + gap;
        top = Math.max(viewportPad, Math.min(window.innerHeight - estCardHeight - viewportPad, spotTop + 24));
      } else if (spaceLeft >= width + gap) {
        left = spotLeft - gap - width;
        top = Math.max(viewportPad, Math.min(window.innerHeight - estCardHeight - viewportPad, spotTop + 24));
      } else if (spaceBelow >= estCardHeight + gap) {
        top = spotBottom + gap;
        left = Math.max(viewportPad, Math.min(window.innerWidth - width - viewportPad, spotLeft));
      } else {
        top = Math.max(viewportPad, spotTop - gap - estCardHeight);
        left = Math.max(viewportPad, Math.min(window.innerWidth - width - viewportPad, spotLeft));
      }
    } else {
      if (spaceBelow >= estCardHeight + gap) {
        top = spotBottom + gap;
        const center = rect.left + rect.width / 2 - width / 2;
        left = Math.max(viewportPad, Math.min(window.innerWidth - width - viewportPad, center));
      } else if (spaceAbove >= estCardHeight + gap) {
        top = spotTop - gap - estCardHeight;
        const center = rect.left + rect.width / 2 - width / 2;
        left = Math.max(viewportPad, Math.min(window.innerWidth - width - viewportPad, center));
      } else if (spaceRight >= width + gap) {
        left = spotRight + gap;
        top = Math.max(viewportPad, Math.min(window.innerHeight - estCardHeight - viewportPad, spotTop));
      } else if (spaceLeft >= width + gap) {
        left = spotLeft - gap - width;
        top = Math.max(viewportPad, Math.min(window.innerHeight - estCardHeight - viewportPad, spotTop));
      } else {
        if (spaceBelow >= spaceAbove) {
          top = spotBottom + gap;
        } else {
          top = Math.max(viewportPad, spotTop - gap - estCardHeight);
        }
        const center = rect.left + rect.width / 2 - width / 2;
        left = Math.max(viewportPad, Math.min(window.innerWidth - width - viewportPad, center));
      }
    }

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
        <span className="font-semibold uppercase tracking-wider">
          {t("adminTour.stepLabel", { current: stepIndex + 1, total: totalSteps })}
        </span>
        <button
          type="button"
          onClick={onSkip}
          className="text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors cursor-pointer"
        >
          {t("adminTour.skipTour")}
        </button>
      </div>

      <h3 className="text-sm font-bold text-[#1E281C] dark:text-white font-bricolage">
        {t(step.titleKey)}
      </h3>
      <p className="mt-1.5 text-xs text-[#525E4C] dark:text-[#CBD5E1] leading-relaxed">
        {t(step.bodyKey)}
      </p>

      {/* FOOTER ACTIONS */}
      <div className="mt-4 pt-3 border-t border-[#F0EFEA] dark:border-[#2A3624] flex items-center justify-between">
        <span className="text-[10px] text-gray-400">{t("adminTour.escHint")}</span>
        <div className="flex items-center gap-2">
          {!isFirst && (
            <button
              type="button"
              onClick={onBack}
              className="px-3 py-1.5 text-xs font-semibold text-[#304831] dark:text-[#C5D6C1] hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
            >
              {t("adminTour.back")}
            </button>
          )}
          <button
            type="button"
            onClick={onNext}
            className="px-4 py-1.5 text-xs font-bold bg-[#243722] hover:bg-[#1A2A19] dark:bg-[#D9A441] dark:hover:bg-[#C29135] text-white dark:text-[#182014] rounded-lg transition-colors cursor-pointer shadow-xs"
          >
            {isLast ? t("adminTour.getStarted") : t("adminTour.next")}
          </button>
        </div>
      </div>
    </div>
  );
}
