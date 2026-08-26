"use client";

import { useEffect, useMemo, useState } from "react";
import Kenat from "kenat";
import axiosInstance from "@/lib/axios";
import type { EthiopianDateParts, LiturgicalBrief, LiturgicalFeast } from "@/types/liturgical";

interface UseLiturgicalTodayResult {
  /** Amharic formatted date, e.g. "ማክሰኞ, ነሐሴ 19 2018" — available instantly via kenat. */
  dateAmharic: string;
  /** English formatted date, e.g. "Tuesday, Nehase 19 2018". */
  dateEnglish: string;
  /** Geez numerals date, e.g. "ነሐሴ ፲፱ ፳፻፲፰". */
  dateGeez: string;
  ethiopianDate: EthiopianDateParts | null;
  feasts: LiturgicalFeast[];
  isFastingDay: boolean;
  weeklyFast: boolean;
  fastingPeriodNames: string[];
  recommendations: LiturgicalBrief["recommendations"];
  /** True while the authoritative backend brief is loading. */
  isLoading: boolean;
}

/**
 * Today's liturgical context for the teacher portal.
 *
 * The calendar math comes from `kenat` client-side so the date paints
 * instantly with zero network dependency; the backend
 * (`/api/liturgical-calendar/today`) then supplies the authoritative
 * feasts, fasting status (including fast-free season rules), and curated
 * course/lesson recommendations. If the backend is unreachable the hook
 * degrades gracefully to client-side data.
 */
export function useLiturgicalToday(): UseLiturgicalTodayResult {
  const [brief, setBrief] = useState<LiturgicalBrief | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    axiosInstance
      .get<LiturgicalBrief>("/api/liturgical-calendar/today")
      .then((res) => {
        if (!cancelled && res.data) {
          setBrief(res.data);
        }
      })
      .catch(() => {
        // Silent degrade — client-side kenat data remains.
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Client-side instant values — recomputed only when the day changes.
  const local = useMemo(() => {
    const now = new Date();
    const kenat = new Kenat(now);
    const feasts = (kenat.isHoliday({ lang: "english" }) || []).map((h) => ({
      key: h.key,
      name: h.name ?? null,
      description: h.description ?? null,
      movable: !!h.movable,
      tags: h.tags ?? [],
    }));
    return {
      dateAmharic: kenat.format({ lang: "amharic", showWeekday: true }),
      dateEnglish: kenat.format({ lang: "english", showWeekday: true }),
      dateGeez: kenat.formatInGeezAmharic(),
      ethiopianDate: kenat.getEthiopian() as EthiopianDateParts,
      feasts,
    };
  }, []);

  const feasts = brief?.feasts?.length ? brief.feasts : local.feasts;

  return {
    dateAmharic: brief?.formattedDate || local.dateAmharic,
    dateEnglish: local.dateEnglish,
    dateGeez: brief?.formattedDateGeez || local.dateGeez,
    ethiopianDate: brief?.ethiopianDate ?? local.ethiopianDate,
    feasts,
    isFastingDay: brief?.isFastingDay ?? false,
    weeklyFast: brief?.weeklyFast ?? false,
    fastingPeriodNames:
      brief?.fastingPeriods?.map((p) => p.name).filter(Boolean) ?? [],
    recommendations: brief?.recommendations ?? [],
    isLoading,
  };
}
