"use client";

import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";
import { useI18n } from "@/i18n";
import { upcomingClassesData } from "@/data/data";

export function UpcomingLiveClasses() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-[#F9F8F4] p-6">
      <h2 className="font-bricolage text-lg font-bold text-foreground">{t("studentLegacy.upcomingLiveClasses")}</h2>
      
      <div className="flex flex-col gap-3">
        {upcomingClassesData.map((cls, i) => (
          <div key={i} className="group flex items-center gap-4 rounded-2xl bg-card p-3 shadow-sm border border-transparent hover:border-brand-gold/30 hover:shadow-md transition-all cursor-pointer">
            <div className="flex h-[50px] w-[50px] shrink-0 flex-col items-center justify-center rounded-xl bg-muted/50 group-hover:bg-brand-gold/10 transition-colors">
              {/* TODO(i18n): "OCT" — month abbreviation baked in src/data/data.ts, no ISO date to format */}
              <span className="text-[10px] font-bold text-muted-foreground leading-none group-hover:text-brand-gold">{cls.month}</span>
              <span className="font-bricolage text-lg font-bold text-foreground leading-tight group-hover:text-brand-gold">{cls.day}</span>
            </div>
            
            <div className="flex flex-1 flex-col justify-center">
              <h3 className="text-sm font-semibold text-foreground group-hover:text-brand-gold transition-colors">{cls.title}</h3>
              <div className="flex items-center gap-1.5 mt-0.5 text-[10px] font-medium text-muted-foreground">
                <Clock className="h-3 w-3" />
                {/* TODO(i18n): "2:00 PM - 3:30 PM" — 12-hour time hand-formatted in src/data/data.ts, outside this file's scope */}
                <span>{cls.time} • {cls.speaker}</span>
              </div>
            </div>
            
            {/* TODO(i18n): "Join Now" / "Join Tomorrow" / "Join Sunday" — btnText baked in src/data/data.ts, no dictionary equivalents */}
            <Button className="h-8 rounded-full bg-brand-gold hover:bg-brand-gold/90 px-4 text-xs font-semibold text-white transition-transform hover:scale-105">
              {cls.btnText}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
