"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ProgramDetail } from "@/types/program";
import { ProgramReviewsSection } from "@/components/reviews/ProgramReviewsSection";

interface ProgramCurriculumProps {
  program: ProgramDetail;
  isEnrolled?: boolean;
}

export function ProgramCurriculum({
  program,
  isEnrolled = false,
}: ProgramCurriculumProps) {
  const [openModule, setOpenModule] = useState<string>("m1");

  const toggleModule = (id: string) => {
    setOpenModule((prev) => (prev === id ? "" : id));
  };

  return (
    <div className="flex flex-col gap-10">
      {/* Overview */}
      <section className="flex flex-col gap-4">
        <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
          Course Overview
        </h2>
        <p className="font-sans text-base leading-relaxed text-[#575757] md:text-lg dark:text-[#c9ccbb]">
          {program.overview}
        </p>
      </section>

      {/* Modules Accordion */}
      <section className="flex flex-col gap-6">
        <h2 className="font-bricolage text-2xl font-semibold text-[#292907] dark:text-[#ece9dd]">
          Course Module
        </h2>
        <div className="flex flex-col gap-3">
          {program.modules.map((mod) => {
            const isOpen = openModule === mod.id;
            return (
              <div
                key={mod.id}
                className="overflow-hidden rounded-xl border border-[#babab4] bg-[#faf8f2] transition-all dark:border-[#2a3624] dark:bg-[#1e2318]"
              >
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className="flex w-full cursor-pointer items-center justify-between p-4 text-left font-manrope text-sm font-bold text-[#292907] hover:bg-[#f0ede4] dark:text-[#ece9dd] dark:hover:bg-[#252c1e]"
                >
                  <span>{mod.title}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#888A75] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && mod.topics && mod.topics.length > 0 && (
                  <div className="border-t border-[#babab4] bg-white/70 px-6 py-4 dark:border-[#2a3624] dark:bg-[#14180f]/50">
                    <ul className="space-y-2 font-manrope text-xs text-[#575757] dark:text-[#c9ccbb]">
                      {mod.topics.map((topic, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d9a441]" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Dynamic Program Reviews Section */}
      <ProgramReviewsSection programId={program.id} isEnrolled={isEnrolled} />
    </div>
  );
}
