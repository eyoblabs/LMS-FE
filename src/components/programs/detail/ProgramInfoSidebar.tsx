"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowRight } from "lucide-react";
import type { ProgramDetail } from "@/types/program";

interface ProgramInfoSidebarProps {
  program: ProgramDetail;
  onEnroll: () => void;
  isEnrolled?: boolean;
  isEnrolling?: boolean;
}

export function ProgramInfoSidebar({
  program,
  onEnroll,
  isEnrolled = false,
  isEnrolling = false,
}: ProgramInfoSidebarProps) {
  const isFree = !program.price || Number(program.price) === 0;
  const priceDisplay = isFree
    ? "Free Track"
    : `${program.price} ${program.currency || "Birr"}`;

  const infoRows = [
    {
      label: "Instructor:",
      value: program.instructor || "Authorized Instructor",
      icon: "/icons/write.svg",
    },
    {
      label: "Duration:",
      value: program.info?.duration || program.duration || "Self-Paced",
      icon: "/icons/clock.svg",
    },
    {
      label: "Lessons:",
      value: program.info?.lessons || `${program.modules?.length ?? 0} Modules`,
      icon: "/icons/play-circle.svg",
    },
    {
      label: "Level:",
      value: program.info?.level || "Beginner to Intermediate",
      icon: "/icons/level.svg",
    },
    {
      label: "Language:",
      value: program.info?.language || "Amharic",
      icon: "/icons/language.svg",
    },
    {
      label: "Price:",
      value: priceDisplay,
      icon: "/icons/file.svg",
    },
    {
      label: "Certificate:",
      value: program.info?.certificate || "Verified Track",
      icon: "/icons/clock.svg",
    },
  ];

  return (
    <aside className="w-full max-w-[340px]">
      <Card className="w-full overflow-hidden rounded-2xl border border-[#babab4] bg-[#faf8f2] shadow-none dark:border-[#2a3624] dark:bg-[#1e2318]">
        <CardContent className="flex flex-col gap-8 p-6">
          <section className="flex flex-col gap-6">
            <h3 className="font-bricolage text-xl font-bold text-[#292907] dark:text-[#ece9dd]">
              Course Information
            </h3>
            <div className="flex flex-col gap-4">
              {infoRows.map(({ label, value, icon }) => (
                <div
                  key={label}
                  className="flex items-center justify-between border-b border-dashed border-[#babab4] pb-2 text-sm dark:border-[#2a3624]"
                >
                  <div className="flex items-center gap-2">
                    <Image src={icon} alt={label} width={20} height={20} />
                    <span className="font-sans text-[#575757] dark:text-[#a0a597]">{label}</span>
                  </div>
                  <span className="font-sans font-medium text-[#292907] dark:text-[#ece9dd]">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {isEnrolled ? (
            <Link
              href="/dashboard"
              className="flex h-14 w-full items-center justify-center gap-2 rounded-[40px] bg-[#30402C] font-sans text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#40572D]"
            >
              <span>CONTINUE LEARNING</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <Button
              variant="outline"
              onClick={onEnroll}
              disabled={isEnrolling}
              className="h-14 w-full rounded-[40px] border-[#292907] bg-transparent font-sans text-sm font-semibold tracking-wide text-[#292907] transition-colors hover:bg-[#292907] hover:text-white disabled:opacity-70 dark:border-[#d9a441] dark:text-[#ece9dd] dark:hover:bg-[#d9a441] dark:hover:text-[#14180f]"
            >
              {isEnrolling ? (
                <Loader2 className="h-5 w-5 animate-spin mx-auto" />
              ) : isFree ? (
                "ENROLL FOR FREE"
              ) : (
                "ENROLL NOW"
              )}
            </Button>
          )}
        </CardContent>
      </Card>
    </aside>
  );
}
