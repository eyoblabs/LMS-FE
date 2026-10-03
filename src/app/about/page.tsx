"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BeginJourney } from "@/components/BeginJourney";
import { Teachers } from "@/components/Teachers";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutMission } from "@/components/about/AboutMission";

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#FCFAF5] dark:bg-[#14180f]">
      <Navbar />

      <AboutHero />

      <AboutMission />

      <Teachers className="pt-8 pb-16" />

      <BeginJourney />
      <Footer />
    </main>
  );
}
