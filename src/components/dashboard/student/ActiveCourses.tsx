"use client";

import Link from "next/link";
import { useI18n, formatStudentNumber } from "@/i18n";
import { activeCoursesData } from "@/data/data";

export function ActiveCourses() {
  const { t, language } = useI18n();

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="font-bricolage text-lg font-bold">{t("studentLegacy.activeCourses")}</h2>
        <Link href="/courses" className="text-xs font-semibold text-brand-gold hover:underline">
          {t("studentLegacy.continueCourse")}
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {activeCoursesData.map((course, i) => (
          <div key={i} className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm hover:border-brand-gold hover:shadow-md transition-all cursor-pointer">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold tracking-wider text-foreground uppercase">
                  {course.code}
                </span>
                <span className="inline-flex items-center rounded-full bg-[#30402C]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#30402C]">
                  {t("studentLegacy.enrolled")}
                </span>
              </div>
              <span className="text-[10px] font-bold text-brand-gold transition-transform group-hover:scale-110">
                {formatStudentNumber(course.progress, language)}%
              </span>
            </div>
            
            <h3 className="text-sm font-semibold text-foreground leading-tight mb-5 group-hover:text-brand-gold transition-colors">
              {course.title}
            </h3>
            
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div 
                className="h-full rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${course.progress}%`, backgroundColor: course.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
