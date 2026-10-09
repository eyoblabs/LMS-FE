"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ProgramItem } from "@/types/program";
import { useI18n } from "@/i18n";

interface ProgramCardProps {
  program: ProgramItem;
  index: number;
}

export function ProgramCard({ program, index }: ProgramCardProps) {
  const router = useRouter();
  const { t } = useI18n();

  return (
    <Card
      data-testid={`card-program-${index}`}
      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#ebe8de] bg-white p-3 shadow-xs transition-all duration-300 hover:border-[#d9a441]/40 hover:shadow-md dark:border-[#2a3624] dark:bg-[#1e2318] dark:hover:border-[#d9a441]/40"
    >
      <CardContent className="flex flex-col gap-4 p-0">
        <div className="relative h-[220px] w-full overflow-hidden rounded-xl bg-[#f0eee6] sm:h-[240px] dark:bg-[#252c1e]">
          <Image
            src={program.image}
            alt={program.title}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>

        <div className="flex w-full flex-col gap-3 px-1 pb-1">
          <div className="flex w-full items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-manrope font-medium text-[#575747] dark:text-[#c4c7b8]">
              <Image src="/icons/clock.svg" alt={t("landing.programCard.clockAlt")} width={14} height={14} className="opacity-80" />
              {program.duration}
            </span>
            {program.rating ? (
              <span className="flex items-center gap-1 font-manrope font-bold text-[#856519] bg-[#FDF6E2] px-2.5 py-0.5 rounded-full dark:bg-[#38301a] dark:text-[#d9b96a]">
                <Star className="h-3 w-3 fill-current text-[#d9a441]" />
                {program.rating}
              </span>
            ) : (
              <span className="flex items-center gap-1 font-manrope font-medium text-[#7A8272] bg-[#F8F7F0] px-2.5 py-0.5 rounded-full dark:bg-[#252E20] dark:text-[#A0A597]">
                <Star className="h-3 w-3 text-[#BABAB4] dark:text-[#404C35]" />
                New
              </span>
            )}
          </div>

          <div className="border-b border-dashed border-[#e7e6e6] pb-2.5 dark:border-[#2a3624]">
            <h3 className="line-clamp-2 min-h-[46px] font-bricolage text-[18px] font-bold leading-snug text-[#292907] transition-colors group-hover:text-[#b8852d] dark:text-[#ece9dd]">
              {program.title}
            </h3>
          </div>

          <Button
            variant="outline"
            data-testid={`btn-view-program-${program.id}`}
            onClick={() => router.push(`/programs/${program.id}`)}
            className="group/btn relative flex h-10 w-full cursor-pointer items-center justify-center overflow-hidden rounded-[40px] border border-[#babab4] bg-transparent pl-4 pr-11 font-manrope text-xs font-bold tracking-[-0.15px] text-[#292907] transition-all duration-300 hover:border-[#7f7a6f] hover:bg-transparent dark:border-[#404c35] dark:text-[#ece9dd] dark:hover:border-[#d9a441]"
          >
            <span className="pointer-events-none absolute inset-y-[2px] right-[2px] w-[34px] rounded-full bg-[#d9a441] transition-[width] duration-500 ease-in-out group-hover/btn:w-[calc(100%-4px)]" />
            <span className="relative z-10 transition-colors duration-300">{t("landing.programCard.viewProgram")}</span>
            <div className="absolute right-0.5 top-0.5 z-10 flex h-[34px] w-[34px] items-center justify-center rounded-full">
              <Image src="/icons/icon.svg" alt={t("landing.programCard.arrowAlt")} width={34} height={34} />
            </div>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
