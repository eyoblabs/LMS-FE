"use client";

import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BeginJourney } from "@/components/BeginJourney";
import { ProgramHero } from "@/components/programs/ProgramHero";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { useProgramStore } from "@/stores/useProgramStore";

export default function ProgramsPage() {
  const { programs, isLoading, fetchPrograms } = useProgramStore();

  useEffect(() => {
    fetchPrograms();
  }, [fetchPrograms]);

  return (
    <main className="flex min-h-screen flex-col bg-[#faf8f2] dark:bg-[#14180f]">
      <Navbar />

      <ProgramHero />

      <section
        id="programs-catalog"
        className="mx-auto w-full max-w-[1290px] px-4 py-16 sm:px-6 lg:px-8"
      >
        {isLoading ? (
          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-[380px] animate-pulse rounded-2xl bg-[#ebe8dd] dark:bg-[#20271b]"
              />
            ))}
          </div>
        ) : (
          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((program, index) => (
              <ProgramCard
                key={program.id || `prog-${index}`}
                program={program}
                index={index}
              />
            ))}
          </div>
        )}
      </section>

      <BeginJourney />
      <Footer />
    </main>
  );
}
