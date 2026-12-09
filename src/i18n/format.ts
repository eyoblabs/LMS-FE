import { Language } from "./types";

/**
 * BCP-47 tag used for `Intl` when rendering dates, times and numbers.
 * Amharic uses the Ethiopian calendar (`am-ET-u-ca-ethiopic`) and `ከሰዓት` time markers.
 */
export const INTL_LOCALE: Record<Language, string> = {
  en: "en-US",
  am: "am-ET-u-ca-ethiopic",
};

const cache = new Map<string, Intl.DateTimeFormat>();

function dateTimeFormat(language: Language, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const key = `${language}|${JSON.stringify(options)}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const created = new Intl.DateTimeFormat(INTL_LOCALE[language], options);
  cache.set(key, created);
  return created;
}

function toDate(value: string | number | Date | null | undefined): Date | null {
  if (value === null || value === undefined || value === "") return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** "26 ሴፕቴ" / "Sep 26" — short calendar day. */
export function formatStudentDate(
  value: string | number | Date | null | undefined,
  language: Language,
  options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" }
): string {
  const date = toDate(value);
  if (!date) return "";
  return dateTimeFormat(language, options).format(date);
}

/** Long form used on detail pages: "26 ሴፕቴምበር 2026" / "September 26, 2026". */
export function formatStudentLongDate(
  value: string | number | Date | null | undefined,
  language: Language
): string {
  return formatStudentDate(value, language, { year: "numeric", month: "long", day: "numeric" });
}

/** "1:00 ከሰዓት" / "1:00 PM" — clock time only. */
export function formatStudentTime(
  value: string | number | Date | null | undefined,
  language: Language
): string {
  const date = toDate(value);
  if (!date) return "";
  return dateTimeFormat(language, { hour: "numeric", minute: "2-digit" }).format(date);
}

const numberCache = new Map<Language, Intl.NumberFormat>();

function numberFormat(language: Language): Intl.NumberFormat {
  const hit = numberCache.get(language);
  if (hit) return hit;
  const created = new Intl.NumberFormat(INTL_LOCALE[language]);
  numberCache.set(language, created);
  return created;
}

/** Locale-aware digit grouping. Amharic uses Latin digits by default, same as English. */
export function formatStudentNumber(value: number, language: Language): string {
  if (!Number.isFinite(value)) return "0";
  return numberFormat(language).format(value);
}

/**
 * Locale-aware number with caller-supplied precision. Used by admin analytics
 * where the fraction-digit budget depends on magnitude (e.g. totals vs. deltas).
 */
export function formatNumber(
  value: number,
  language: Language,
  options?: Intl.NumberFormatOptions
): string {
  if (!Number.isFinite(value)) return "0";
  return new Intl.NumberFormat(INTL_LOCALE[language], options).format(value);
}

/** Magnitude-aware precision: whole units once the number is large, cents below that. */
export function formatCompactAmount(value: number, language: Language): string {
  return formatNumber(value, language, {
    maximumFractionDigits: value >= 1000 ? 0 : 2,
  });
}

/** Locale-aware currency, e.g. "1,200 ETB" / "ETB 1,200". */
export function formatStudentCurrency(value: number, language: Language, currency = "ETB"): string {
  if (!Number.isFinite(value)) return "";
  return new Intl.NumberFormat(INTL_LOCALE[language], {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

/** Locale-aware file size, e.g. "2.4 MB". */
export function formatStudentFileSize(bytes: number, language: Language): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  const megabytes = bytes / (1024 * 1024);
  return `${new Intl.NumberFormat(INTL_LOCALE[language], {
    minimumFractionDigits: megabytes < 10 ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(megabytes)} MB`;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Whole-day distance from today (negative = past, 0 = today, 1 = tomorrow). */
export function studentDayOffset(value: string | number | Date | null | undefined): number | null {
  const date = toDate(value);
  if (!date) return null;
  const startOf = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  return Math.round((startOf(date) - startOf(new Date())) / DAY_MS);
}

/** True when the date falls on the current day. */
export function isStudentToday(value: string | number | Date | null | undefined): boolean {
  return studentDayOffset(value) === 0;
}
