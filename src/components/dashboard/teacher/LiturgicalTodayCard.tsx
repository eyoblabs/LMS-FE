"use client";

import React from "react";
import { Cross, Sparkles, ArrowRight } from "lucide-react";
import { useLiturgicalToday } from "@/hooks/useLiturgicalToday";
import { useI18n } from "@/i18n";
import type { TeacherView } from "@/data/data";

interface LiturgicalTodayCardProps {
  onSelectView?: (view: TeacherView) => void;
}

/** Thin gold manuscript rule with a diamond ornament at its center. */
function GoldRule() {
  return (
    <span className="flex items-center gap-1.5" aria-hidden="true">
      <span className="h-px w-5 sm:w-7 bg-[#D9C89A]" />
      <span className="text-[9px] leading-none text-[#B99B54]">✦</span>
      <span className="h-px w-5 sm:w-7 bg-[#D9C89A]" />
    </span>
  );
}

/**
 * Dashboard strip showing today's Ethiopian liturgical context in a
 * parchment/manuscript style: Geez-numeral date as the hero element,
 * feasts and fasting status, plus curated content recommendations
 * tied to today by the review team.
 */
export function LiturgicalTodayCard({ onSelectView }: LiturgicalTodayCardProps) {
  const {
    dateAmharic,
    dateEnglish,
    dateGeez,
    feasts,
    isFastingDay,
    weeklyFast,
    fastingPeriodNames,
    recommendations,
    isLoading,
  } = useLiturgicalToday();
  const { t } = useI18n();

  const weekdayAmharic = dateAmharic.split(",")[0]?.trim();

  const topRecommendation =
    recommendations.length > 0
      ? recommendations.slice().sort((a, b) => b.priority - a.priority)[0]
      : null;
  const recommendationClickable = !!topRecommendation?.content.course && !!onSelectView;

  return (
    <section
      aria-label={t("dash.liturgicalLabel")}
      className="liturgical-card relative overflow-hidden rounded-2xl border border-[#E3D5B3] dark:border-[#4a4026] px-4 py-4 sm:px-6 flex flex-col lg:flex-row lg:items-center gap-4 bg-[linear-gradient(120deg,#FCF8ED_0%,#F5E9C9_45%,#EBD6A4_100%)] dark:bg-[linear-gradient(120deg,#262112_0%,#2e2717_45%,#38301c_100%)]"
    >
      {/* Soft gold washes for an aged-manuscript sheen */}
      <span
        aria-hidden="true"
        className="liturgical-glow pointer-events-none absolute -top-14 -right-10 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(217,164,65,0.22),transparent_70%)]"
      />
      <span
        aria-hidden="true"
        className="liturgical-glow pointer-events-none absolute -bottom-16 left-24 h-40 w-64 rounded-full bg-[radial-gradient(circle,rgba(85,107,58,0.12),transparent_70%)] [animation-delay:-4.5s] [animation-direction:alternate-reverse]"
      />
      {/* Light band sweeping across the whole card */}
      <span aria-hidden="true" className="liturgical-date-sheen" />
      {/* Date block */}
      <div className="relative flex items-center gap-3.5 min-w-0">
        <span
          className="w-11 h-11 rounded-full border border-[#D9C89A] dark:border-[#8a7540] bg-transparent text-[#916818] dark:text-[#D9A441] flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <Cross className="w-4.5 h-4.5" strokeWidth={1.75} />
        </span>
        <div className="min-w-0">
          {/* Hero: Geez numerals date */}
          <p className="font-bricolage text-lg sm:text-xl font-bold text-[#292907] dark:text-[#F1DFAF] leading-snug truncate">
            {dateGeez}
          </p>
          <p className="text-[11px] text-[#7d6f4e] dark:text-[#B9A87C] mt-1 truncate">
            {weekdayAmharic && <span className="font-bold">{weekdayAmharic} · </span>}
            {dateEnglish}
          </p>
        </div>
      </div>

      {/* Feasts + fasting status, framed by manuscript rules */}
      <div className="relative flex items-center gap-3 flex-wrap lg:flex-1 lg:justify-center min-w-0" role="status">
        <GoldRule />

        {isLoading &&
          feasts.length === 0 &&
          !isFastingDay && (
            <>
              <span className="h-5 w-24 rounded-full bg-[#EBE2C8] animate-pulse" />
              <span className="h-5 w-16 rounded-full bg-[#EBE2C8] animate-pulse" />
            </>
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
            {t("dash.fasting")}
            {fastingPeriodNames.length > 0 && (
              <span className="font-medium">· {fastingPeriodNames.join(", ")}</span>
            )}
            {!isLoading && weeklyFast && fastingPeriodNames.length === 0 && (
              <span className="font-medium">· {t("dash.weeklyFastNote")}</span>
            )}
          </span>
        )}

        {!isLoading && !isFastingDay && feasts.length === 0 && (
          <span className="text-[11px] text-[#7d6f4e] font-medium italic">
            {t("dash.noFeastOrFast")}
          </span>
        )}

        <GoldRule />
      </div>

      {/* Curated recommendation for today */}
      {topRecommendation && (
        <button
          type="button"
          disabled={!recommendationClickable}
          onClick={() => onSelectView?.("courses")}
          className="group relative flex items-center gap-2 self-start lg:self-auto shrink-0 max-w-full pl-3 border-l border-[#D9C89A] dark:border-[#8a7540] text-left cursor-pointer disabled:cursor-default"
          title={topRecommendation.description || topRecommendation.title}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#B58127] dark:text-[#D9A441] shrink-0" aria-hidden="true" />
          <span className="min-w-0">
            <span className="text-[10px] font-bold tracking-wider text-[#8A7B55] dark:text-[#B9A87C] uppercase block">
              {t("dash.suggestedToday")}
            </span>
            <span className="text-xs font-bold text-[#6b531a] dark:text-[#E5C87B] truncate block max-w-55 group-hover:underline">
              {topRecommendation.title}
            </span>
          </span>
          {recommendationClickable && (
            <ArrowRight
              className="w-3.5 h-3.5 text-[#8A7B55] shrink-0 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          )}
        </button>
      )}
    </section>
  );
}
