"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export function AboutMission() {
  const pillars = [
    {
      title: "Centuries of Sacred Tradition",
      desc: "Direct access to Zema, Qene, Metshaf, and Quter Bet cathedral curriculum.",
    },
    {
      title: "Monastic & Seminary Faculty",
      desc: "Learn from recognized priests, debteras, and theological educators.",
    },
    {
      title: "Bilingual Ge'ez & Amharic Learning",
      desc: "Accessible readings, audio pronunciations, and translated study resources.",
    },
    {
      title: "Verified Course Certificates",
      desc: "Record your academic achievement and personal spiritual dedication.",
    },
  ];

  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-[#EBE8DC] bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12 lg:gap-14 dark:border-[#283222] dark:bg-[#1a2016]">
        {/* Left: Featured Image */}
        <div className="relative mx-auto aspect-4/3 w-full max-w-[500px] overflow-hidden rounded-2xl border-2 border-[#d9a441]/40 shadow-md lg:col-span-6 lg:max-w-none">
          <Image
            src="/assets/orthodox-welcome-hero.jpg"
            alt="Orthodox liturgical masters and students"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-4 rounded-full bg-[#242e1f]/90 px-3.5 py-1 text-xs font-semibold text-[#d9a441] backdrop-blur-xs">
            Rooted in Antiquity · Built for Today
          </span>
        </div>

        {/* Right: Mission & Pillars */}
        <div className="flex flex-col items-start lg:col-span-6">
          <span className="mb-2 text-xs font-bold tracking-wider text-[#d9a441] uppercase">
            Our Purpose & Heritage
          </span>

          <h2 className="mb-4 font-bricolage text-2xl font-bold leading-tight text-[#292907] sm:text-3xl dark:text-[#f7f5ee]">
            Bridging Ancient Cathedral Schools with Modern Digital Learning
          </h2>

          <p className="mb-6 font-manrope text-sm leading-relaxed text-[#5D5F4D] dark:text-[#a8ad97]">
            Gubaye was founded to bring the depth of Ethiopian Orthodox ecclesiastical scholarship
            to learners across the world. We combine authentic liturgical wisdom with structured
            courses, trusted teachers, and interactive community.
          </p>

          <div className="grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2">
            {pillars.map((p, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 rounded-xl bg-[#FAF8F2] p-3 dark:bg-[#14180f]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d9a441]" />
                <div>
                  <h4 className="font-bricolage text-xs font-bold text-[#292907] dark:text-[#f7f5ee]">
                    {p.title}
                  </h4>
                  <p className="font-manrope text-[11px] text-[#7A8272] dark:text-[#9ea492]">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
