"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  const handleExplore = () => {
    const el = document.querySelector("#courses");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full overflow-hidden mt-2 lg:mt-4">
      {/* ── VIDEO BACKGROUND (natural 16:9 height) ── */}
      <div className="relative w-full overflow-hidden rounded-b-[24px] lg:rounded-b-[40px]">
        {/* The video sets the section height via aspect-video */}
        <div className="relative aspect-video bg-[#1a1a0a]">
          <iframe
            src="https://www.youtube.com/embed/p3OErIDJRhA?autoplay=1&mute=1&loop=1&playlist=p3OErIDJRhA&controls=0&showinfo=0&modestbranding=1&start=465&end=690&rel=0&iv_load_policy=3&disablekb=1&playsinline=1"
            title="Gubae LMS Introduction"
            allow="autoplay; encrypted-media"
            allowFullScreen
            className="pointer-events-none absolute inset-0 w-full h-full border-0"
            loading="eager"
          />

          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#292907]/65 via-[#292907]/50 to-[#292907]/75" />

          {/* ── TEXT CONTENT CENTERED OVER VIDEO ── */}
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
            <div className="flex w-full max-w-[900px] flex-col items-center gap-6 md:gap-8">

              {/* Heading */}
              <h1
                className="max-w-[900px] text-center font-bricolage"
                data-testid="hero-heading"
              >
                <span className="block text-[28px] font-bold leading-[1.1] tracking-[-1.5px] text-white sm:text-[36px] md:text-[48px] lg:text-[64px] lg:leading-[76px] drop-shadow-lg">
                  Preserving{" "}
                  <span className="text-[#d9a441]">Orthodox</span>
                  {" "}Wisdom Through Modern Learning
                </span>
              </h1>

              {/* Description */}
              <p
                className="max-w-[608px] text-center font-manrope text-[16px] leading-[24px] font-normal text-white/85 md:text-[22px] md:leading-[30px] drop-shadow-md"
                data-testid="hero-description"
              >
                Access authentic Orthodox learning anytime, anywhere with courses, live classes, and certification.
              </p>

              {/* CTA */}
              <div className="flex flex-col items-center gap-3">
                <Button
                  type="button"
                  data-testid="hero-cta"
                  onClick={handleExplore}
                  className="group relative flex h-[52px] cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-[50px] border border-white/30 bg-white/15 backdrop-blur-md pl-6 pr-1.5 font-sans text-base font-medium text-white transition-all duration-500 hover:bg-white hover:text-[#282906] hover:border-white"
                >
                  <span
                    className="pointer-events-none absolute inset-y-[5px] right-[6px] w-[40px] rounded-full bg-[#D9A441] transition-[width] duration-700 ease-in-out group-hover:w-[calc(100%-12px)]"
                  />
                  <span className="relative z-10">EXPLORE OUR COURSES</span>
                  <div className="relative z-10 flex h-[40px] w-[40px] items-center justify-center rounded-full">
                    <Image
                      src="/icons/icon-14.svg"
                      alt="Arrow Right"
                      width={40}
                      height={40}
                      className="block"
                    />
                  </div>
                </Button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};