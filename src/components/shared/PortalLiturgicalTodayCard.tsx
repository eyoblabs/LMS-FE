"use client";

import React from "react";
import { Cross, ArrowRight } from "lucide-react";
import { useLiturgicalToday } from "@/hooks/useLiturgicalToday";
import { useI18n } from "@/i18n";

function GoldRule() {
  return (
    <span className="flex items-center gap-1.5" aria-hidden="true">
      <span className="h-px w-5 sm:w-7 bg-[#D9C89A]" />
      <span className="text-[9px] leading-none text-[#B99B54]">✦</span>
      <span className="h-px w-5 sm:w-7 bg-[#D9C89A]" />
    </span>
  );
}

interface PortalLiturgicalTodayCardProps {
  onSpotlightClick?: () => void;
}

/**
 * Shared Ethiopian Orthodox Liturgical Today banner showing the Ge'ez date,
 * daily feasts, and fasting seasons.
 */
export function PortalLiturgicalTodayCard({
  onSpotlightClick,
}: PortalLiturgicalTodayCardProps) {
  const { t } = useI18n();
  const {
    dateAmharic,
    dateEnglish,
    dateGeez,
    feasts,
    isFastingDay,
    fastingPeriodNames,
    recommendations,
    isLoading,
  } = useLiturgicalToday();

  const weekdayAmharic = dateAmharic.split(",")[0]?.trim();
  const topRec = recommendations.length > 0 ? recommendations[0] : null;

  return (
    <section
      aria-label={t("adminDashboard.liturgicalAriaLabel")}
      className="relative overflow-hidden rounded-2xl border border-[#E3D5B3] dark:border-[#4a4026] px-4 py-4 sm:px-6 flex flex-col lg:flex-row lg:items-center gap-4 bg-[linear-gradient(120deg,#FCF8ED_0%,#F5E9C9_45%,#EBD6A4_100%)] dark:bg-[linear-gradient(120deg,#262112_0%,#2e2717_45%,#38301c_100%)] font-manrope shadow-xs"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 -right-10 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(217,164,65,0.22),transparent_70%)]"
      />

      {/* Date block with Ethiopian Cross */}
      <div className="relative flex items-center gap-3.5 min-w-0">
        <span
          className="w-11 h-11 rounded-full border border-[#D9C89A] dark:border-[#8a7540] bg-transparent text-[#916818] dark:text-[#D9A441] flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <Cross className="w-4.5 h-4.5" strokeWidth={1.75} />
        </span>
        <div className="min-w-0">
          <p className="font-bricolage text-lg sm:text-xl font-bold text-[#292907] dark:text-[#F1DFAF] leading-snug truncate">
            {dateGeez}
          </p>
          <p className="text-[11px] text-[#7d6f4e] dark:text-[#B9A87C] mt-0.5 truncate">
            {weekdayAmharic && <span className="font-bold">{weekdayAmharic} · </span>}
            {dateEnglish}
          </p>
        </div>
      </div>

      {/* Feasts + fasting status */}
      <div className="relative flex items-center gap-3 flex-wrap lg:flex-1 lg:justify-center min-w-0" role="status">
        <GoldRule />

        {isLoading && feasts.length === 0 && !isFastingDay && (
          <span className="h-5 w-24 rounded-full shimmer-medium" />
        )}

        {feasts.map((feast) => (
          <span
            key={feast.key ?? feast.name ?? "feast"}
            className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-[#D9C89A] dark:border-[#8a7540] text-[#8A6A1F] dark:text-[#D9B96A] text-[11px] font-bold"
          >
            {feast.name}
          </span>
        ))}

        {isFastingDay && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F1E7CC] dark:bg-[#3a3018] border border-[#D9C89A] dark:border-[#8a7540] text-[#7A5A16] dark:text-[#D9B96A] text-[11px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B58127]" aria-hidden="true" />
            {t("adminDashboard.fasting")}
            {fastingPeriodNames.length > 0 && <span className="font-medium">· {fastingPeriodNames.join(", ")}</span>}
          </span>
        )}

        {!isLoading && !isFastingDay && feasts.length === 0 && (
          <span className="text-[11px] text-[#7d6f4e] dark:text-[#B9A87C] font-medium italic">
            {t("adminDashboard.regularLiturgicalDay")}
          </span>
        )}

        <GoldRule />
      </div>

      {/* Academic / Theological Spotlight action */}
      {topRec && onSpotlightClick && (
        <button
          type="button"
          onClick={onSpotlightClick}
          className="group relative flex items-center gap-2 self-start lg:self-auto shrink-0 max-w-full pl-3 border-l border-[#D9C89A] dark:border-[#8a7540] text-left cursor-pointer"
        >
          <div className="min-w-0">
            <p className="text-[10px] uppercase font-bold text-[#8A6A1F] dark:text-[#D9B96A] tracking-wider">
              {t("adminDashboard.academicSpotlight")}
            </p>
            <p className="text-xs font-semibold text-[#292907] dark:text-[#F1DFAF] truncate max-w-[220px]">
              {topRec.title}
            </p>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-[#8A6A1F] dark:text-[#D9B96A] transition-transform group-hover:translate-x-0.5" />
        </button>
      )}
    </section>
  );
}
