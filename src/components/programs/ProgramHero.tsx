"use client";

import Image from "next/image";

export function ProgramHero() {
  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden bg-[#242e1f] px-4 pb-14 pt-28 text-center md:pb-20 md:pt-36 dark:bg-[#151b12]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] dark:opacity-[0.03]">
        <Image
          src="/assets/bg--mask-group-1.png"
          alt="Traditional pattern"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        <h1 className="mb-4 font-bricolage text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[50px] md:leading-[60px]">
          Deepen your understanding of{" "}
          <span className="text-[#d9a441]">Orthodox teachings</span> with courses.
        </h1>
        <p className="mx-auto max-w-2xl font-manrope text-base leading-relaxed text-[#c6cbba] md:text-lg">
          Flexible and practical courses designed to help learners deepen their knowledge
          and strengthen their understanding of Orthodox teachings
        </p>
      </div>
    </section>
  );
}
