import Kenat, {
  MonthGrid,
  toGeez,
  monthNames,
  getHolidaysInMonth,
  getBahireHasab,
} from "kenat";
import { EthiopianDateObj, KenatDayData } from "@/types/student/calendar";

export { getHolidaysInMonth };

export interface BahireHasabSummary {
  ameteAlem: number;
  evangelist: string;
  year: number;
  seasonText: string;
}

export function getKenatNow(): {
  ethiopian: EthiopianDateObj;
  formatted: string;
  gregorian: { year: number; month: number; day: number };
} {
  const k = new Kenat();
  return {
    ethiopian: {
      year: k.ethiopian.year,
      month: k.ethiopian.month,
      day: k.ethiopian.day,
    },
    formatted: k.format({ calendar: "ethiopian", lang: "amharic" }),
    gregorian: k.getGregorian(),
  };
}

export function getEthMonthNames(monthIndex: number): {
  amharic: string;
  english: string;
} {
  const idx = Math.max(1, Math.min(13, monthIndex)) - 1;
  return {
    amharic: monthNames.amharic[idx] || "መስከረም",
    english: monthNames.english[idx] || "Meskerem",
  };
}

export function formatGeez(numberVal: number): string {
  try {
    return toGeez(numberVal);
  } catch {
    return String(numberVal);
  }
}

export function getBahireHasabInfo(ethYear: number): BahireHasabSummary {
  try {
    const res = getBahireHasab(ethYear);
    return {
      ameteAlem: res.ameteAlem,
      evangelist: res.evangelist.name,
      year: ethYear,
      seasonText: `ዘመነ ${res.evangelist.name}`,
    };
  } catch {
    return {
      ameteAlem: 7519,
      evangelist: "ሉቃስ",
      year: ethYear,
      seasonText: "ዘመነ ሉቃስ",
    };
  }
}

export function generateKenatMonthGrid(
  year: number,
  month: number
): {
  headers: string[];
  days: (KenatDayData | null)[];
  monthName: string;
} {
  const grid = new MonthGrid({
    year,
    month,
    weekdayLang: "amharic",
    weekStart: 1, // Monday
  });

  const generated = grid.generate();
  const rawHolidays = getHolidaysInMonth(year, month);

  const days: (KenatDayData | null)[] = generated.days.map((item) => {
    if (!item) return null;
    const ethYear = Number(item.ethiopian.year);
    const ethMonth = Number(item.ethiopian.month);
    const ethDay = Number(item.ethiopian.day);

    const dayHolidays = rawHolidays.filter(
      (h) => h.ethiopian.day === ethDay && h.ethiopian.month === ethMonth
    );

    return {
      ethiopian: {
        year: ethYear,
        month: ethMonth,
        day: ethDay,
        display: String(item.ethiopian.day),
      },
      gregorian: {
        year: item.gregorian.year,
        month: item.gregorian.month,
        day: item.gregorian.day,
        display: String(item.gregorian.day),
      },
      weekday: item.weekday,
      weekdayName: item.weekdayName,
      isToday: Boolean(item.isToday),
      holidays: dayHolidays.map((h) => ({
        key: h.key,
        name: h.name,
        description: h.description,
        tags: h.tags,
      })),
    };
  });

  return {
    headers: generated.headers,
    days,
    monthName: generated.monthName,
  };
}
