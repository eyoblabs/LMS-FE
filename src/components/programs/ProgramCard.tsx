"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Star, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ProgramItem } from "@/types/program";

interface ProgramCardProps {
  program: ProgramItem;
  index: number;
}

export function ProgramCard({ program, index }: ProgramCardProps) {
  const router = useRouter();

  return (
    <Card
      data-testid={`card-program-${index}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#EBE8DC] bg-white pt-2 shadow-xs transition-shadow duration-300 hover:shadow-md dark:border-[#283222] dark:bg-[#1a2016]"
    >
      <CardContent className="flex flex-col items-center gap-4 px-2 pb-5">
        <div className="relative h-[240px] w-full overflow-hidden rounded-xl sm:h-[260px]">
          <Image
            src={program.image}
            alt={program.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>

        <div className="flex w-full flex-col gap-4 px-3">
          <div className="flex w-full items-center justify-between text-xs font-semibold text-[#5D5F4D] dark:text-[#a8ad97]">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#888A75]" />
              {program.duration}
            </span>
            <span className="flex items-center gap-1 text-[#d9a441]">
              <Star className="h-3.5 w-3.5 fill-current" />
              {program.rating}
            </span>
          </div>

          <h3 className="min-h-[48px] font-bricolage text-lg font-bold leading-snug text-[#292907] dark:text-[#f7f5ee]">
            {program.title}
          </h3>

          <Button
            type="button"
            data-testid={`btn-view-program-${program.id}`}
            onClick={() => router.push(`/programs/${program.id}`)}
            className="group/btn relative flex h-11 w-full cursor-pointer items-center justify-between overflow-hidden rounded-[50px] border border-[#dcd8cb] bg-white pl-5 pr-1 font-manrope text-xs font-bold uppercase tracking-wider text-[#292907] transition-all duration-300 hover:border-[#282906] hover:text-white dark:border-[#384330] dark:bg-[#14180f] dark:text-[#f7f5ee] dark:hover:border-[#d9a441]"
          >
            <span className="pointer-events-none absolute inset-y-[3px] right-[4px] w-[34px] rounded-full bg-[#d9a441] transition-[width] duration-700 ease-in-out group-hover/btn:w-[calc(100%-8px)]" />
            <span className="relative z-10 transition-colors duration-300">VIEW COURSE</span>
            <div className="relative z-10 flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#FAF8F2] dark:bg-[#1a2016]">
              <Image src="/icons/icon-14.svg" alt="Arrow" width={34} height={34} className="block" />
            </div>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
