"use client";

import Image from "next/image";
import { useI18n } from "@/i18n";

export function ProgramHero() {
  const { t } = useI18n();
  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden bg-[#242e1f] px-4 pb-14 pt-28 text-center md:pb-20 md:pt-36 dark:bg-[#151b12]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] dark:opacity-[0.03]">
        <Image
          src="/assets/bg--mask-group-1.png"
          alt={t("landing.programs.backgroundAlt")}
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        <h1 className="mb-4 font-bricolage text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[50px] md:leading-[60px]">
          {t("landing.coursesPage.titleLead")}{" "}
          <span className="text-[#d9a441]">{t("landing.coursesPage.titleHighlight")}</span> {t("landing.coursesPage.titleTrail")}
        </h1>
        <p className="mx-auto max-w-2xl font-manrope text-base leading-relaxed text-[#c6cbba] md:text-lg">
          {t("landing.coursesPage.subtitle")}
        </p>
      </div>
    </section>
  );
}
