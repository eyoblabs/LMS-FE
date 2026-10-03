"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BeginJourney } from "@/components/BeginJourney";
import { Teachers } from "@/components/Teachers";

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#FCFAF5] dark:bg-[#14180f]">
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-4 pb-8 pt-28 text-center md:pb-12 md:pt-36">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-5 font-bricolage text-3xl font-bold leading-tight text-[#292907] sm:text-4xl md:text-[50px] md:leading-[60px] dark:text-[#ece9dd]">
            Deepen your understanding of{" "}
            <span className="text-[#d9a441]">Orthodox teachings</span> with courses.
          </h1>
          <p className="mx-auto max-w-2xl font-manrope text-base leading-relaxed text-[#5D5F4D] sm:text-lg dark:text-[#c9ccbb]">
            Flexible and practical courses designed to help learners deepen their knowledge
            and strengthen their understanding of Orthodox teachings
          </p>
        </div>
      </section>

      {/* Experienced Teachers Section */}
      <Teachers className="pt-4 pb-16" />

      {/* Bottom Conversion & Footer */}
      <BeginJourney />
      <Footer />
    </main>
  );
}
