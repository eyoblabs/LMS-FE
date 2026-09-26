"use client";

import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/i18n";
import { activeProgramsData } from "@/data/data";

export function ActivePrograms() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="font-bricolage text-lg font-bold">{t("studentLegacy.activePrograms")}</h2>
        <Link href="/programs" className="text-xs font-semibold text-brand-gold hover:underline">
          {t("studentLegacy.viewAll")}
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {activeProgramsData.map((program, i) => (
          <div key={i} className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm hover:border-brand-gold hover:shadow-md transition-all cursor-pointer">
            <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-xl bg-brand-gold text-white transition-transform group-hover:scale-105">
              <Image src={program.icon} alt="" width={28} height={28} className="brightness-0 invert" />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="font-bold text-sm text-foreground leading-tight group-hover:text-brand-gold transition-colors">{program.title}</h3>
              <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide mt-1">
                {program.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
