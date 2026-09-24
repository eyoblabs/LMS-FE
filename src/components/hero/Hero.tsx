"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { heroSlides, SLIDE_INTERVAL } from "./slides";
import { HeroCopy } from "./HeroCopy";
import { HeroCardStack } from "./HeroCardStack";

export const Hero = () => {
  const shouldReduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const nextSlide = useCallback(() => {
    setPrevIndex(currentIndex);
    setCurrentIndex((prev) => (prev + 1) % heroSlides.length);
  }, [currentIndex]);

  useEffect(() => {
    if (shouldReduceMotion || isHovered) return;

    const currentSlide = heroSlides[currentIndex];
    const duration = currentSlide?.duration ?? (currentSlide?.videoSrc ? 10000 : SLIDE_INTERVAL);

    const timer = window.setTimeout(() => {
      nextSlide();
    }, duration);

    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion, isHovered, nextSlide, currentIndex]);

  const handleExplore = () => {
    const el = document.querySelector("#courses");
    if (el) el.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
  };

  const handlePrograms = () => {
    const el = document.querySelector("#programs");
    if (el) el.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
  };

  return (
    <section className="relative mt-3 w-full overflow-hidden bg-[#fcfaf5] pb-14 pt-8 sm:mt-6 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-16 dark:bg-[#121203]">
      <HeroBackdrop />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-stretch gap-10 px-4 sm:px-6 md:gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14 lg:px-8">
        <HeroCopy
          shouldReduceMotion={shouldReduceMotion}
          onExplore={handleExplore}
          onPrograms={handlePrograms}
        />

        <HeroCardStack
          currentIndex={currentIndex}
          prevIndex={prevIndex}
          isMobile={isMobile}
          shouldReduceMotion={shouldReduceMotion}
          onNext={nextSlide}
          onHoverChange={setIsHovered}
        />
      </div>
    </section>
  );
};

function HeroBackdrop() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-[0.14] mix-blend-multiply dark:opacity-[0.06]"
        aria-hidden="true"
      >
        <Image
          src="/assets/bg--mask-group-1.png"
          alt=""
          width={1280}
          height={480}
          className="h-full w-full object-cover object-top"
          priority
        />
      </div>
      <div
        className="pointer-events-none absolute -left-28 top-28 h-72 w-72 rounded-full bg-[#d9a441]/10 blur-3xl dark:bg-[#d9a441]/5"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-10%] top-12 h-80 w-80 rounded-full bg-[#6f7450]/10 blur-3xl dark:bg-[#6f7450]/5"
        aria-hidden="true"
      />
    </>
  );
}