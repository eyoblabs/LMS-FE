"use client";

import { Sparkles, BookOpen, Users, Award } from "lucide-react";

export function AboutHero() {
  const highlights = [
    { icon: BookOpen, label: "Traditional Curriculum", desc: "Zema, Qene, & Scripture" },
    { icon: Users, label: "30k+ Students", desc: "Worldwide Orthodox learners" },
    { icon: Award, label: "Certified Tracks", desc: "Recognized achievement" },
  ];

  return (
    <section className="relative flex flex-col items-center justify-center px-4 pb-12 pt-28 text-center md:pb-16 md:pt-36">
      <div className="mx-auto max-w-4xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d9a441]/30 bg-[#d9a441]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#8a6519] dark:text-[#e5b85e]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>About Gubaye Orthodox LMS</span>
        </div>

        <h1 className="mb-5 font-bricolage text-3xl font-bold leading-tight text-[#292907] sm:text-4xl md:text-[50px] md:leading-[60px] dark:text-[#ece9dd]">
          Deepen your understanding of{" "}
          <span className="text-[#d9a441]">Orthodox teachings</span> with courses.
        </h1>

        <p className="mx-auto max-w-2xl font-manrope text-base leading-relaxed text-[#5D5F4D] sm:text-lg dark:text-[#c9ccbb]">
          Flexible and practical courses designed to help learners deepen their knowledge
          and strengthen their understanding of Orthodox teachings.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {highlights.map((h, i) => {
            const Icon = h.icon;
            return (
              <div
                key={i}
                className="flex items-center gap-3.5 rounded-2xl border border-[#EBE8DC] bg-white p-4 text-left shadow-2xs dark:border-[#283222] dark:bg-[#1a2016]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#242e1f] text-[#d9a441]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bricolage text-sm font-bold text-[#292907] dark:text-[#f7f5ee]">
                    {h.label}
                  </h4>
                  <p className="font-manrope text-xs text-[#7A8272] dark:text-[#9ea492]">
                    {h.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
