"use client";

import { cn } from "@/lib/utils";
import Kenat from "kenat";
import { useMemo } from "react";
import { useI18n } from "@/i18n";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";

const AMHARIC_DAYS = ["እሑድ", "ሰኞ", "ማክሰኞ", "ረቡዕ", "ሐሙስ", "አርብ", "ቅዳሜ"];

export function AttendanceWidget() {
  const { t, language } = useI18n();
  const { data } = useStudentDashboardStore();
  const attendancePercent = data?.metrics?.attendancePercent;

  const { ethDate, weekDays } = useMemo(() => {
    const today = new Kenat();
    const date = today.formatWithWeekday(language === "am" ? "amharic" : "english", language === "am");

    // Generate last 7 days including today
    const days = Array.from({ length: 7 }).map((_, i) => {
      const d = today.addDays(-(6 - i));
      const shortDay = AMHARIC_DAYS[d.weekday()].charAt(0);
      const isWeekend = d.weekday() === 0 || d.weekday() === 6;
      return { day: shortDay, status: isWeekend ? "empty" : (attendancePercent && attendancePercent > 0 ? "present" : "empty") };
    });

    return { ethDate: date, weekDays: days };
  }, [language, attendancePercent]);

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-xs mt-4 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h2 className="text-sm font-semibold text-foreground">{t("studentLegacy.attendanceTitle")}</h2>
          <p className="text-[10px] text-muted-foreground mt-1 font-medium">{ethDate}</p>
        </div>
        <span className="text-[10px] font-bold text-brand-gold bg-brand-gold/10 px-2 py-1 rounded-full">
          {attendancePercent !== null && attendancePercent !== undefined ? `${attendancePercent}%` : "—"}
        </span>
      </div>
      
      <div className="flex justify-between gap-1 mb-6 px-2">
        {weekDays.map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-3">
            <span className="text-[10px] font-bold text-foreground">{d.day}</span>
            <div 
              className={cn(
                "h-4 w-4 rounded-full transition-transform hover:scale-125 duration-300 cursor-pointer",
                d.status === "present" && "bg-brand-gold",
                d.status === "absent" && "bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.4)]",
                d.status === "empty" && "bg-brand-gold/20"
              )}
            />
          </div>
        ))}
      </div>
      
      <p className="text-[10px] text-brand-gold font-medium leading-relaxed px-2 text-center">
        {t("studentLegacy.attendanceStreak")}
      </p>
    </div>
  );
}
