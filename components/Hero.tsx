"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  const handleExplore = () => {
    const el = document.querySelector("#courses");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full overflow-hidden mt-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px] md:h-[320px] lg:h-[450px] z-0 flex items-start justify-center overflow-hidden">
        <Image
          src="/assets/bg--mask-group-1.png"
          alt="Background image"
          width={1280}
          height={50}
          aria-hidden="true"
          className="w-full max-w-7xl object-cover opacity-300"
          loading="eager"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-4 pt-16 pb-10 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24">
        <div className="flex w-full max-w-225 flex-col items-center gap-8 md:gap-10">

          {/* Heading */}
          <h1
            className="max-w-[900px] text-center font-bricolage"
            data-testid="hero-heading"
          >
            <span className="block text-[32px] font-bold leading-[1.1] tracking-[-1.5px] text-[#292907] sm:text-[40px] md:text-[48px] lg:text-[64px] lg:leading-[76px]">
              Preserving{" "}
              <span className="text-[#d9a441]">Orthodox</span>
              {" "}Wisdom Through Modern Learning
            </span>
          </h1>

          {/* Description */}
          <p
            className="max-w-[608px] text-center font-manrope text-[18px] leading-[26px] font-normal text-[#4a4a2e] md:text-[24px]"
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
              className="group relative flex h-[52px] cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-[50px] border border-[#282906] bg-[#282906] pl-6 pr-1.5 font-sans text-base font-medium text-white transition-colors duration-500 hover:text-[#282906]"
            >
              <span
                className="pointer-events-none absolute inset-y-[5px] right-[6px] w-[40px] rounded-full bg-[#FCFAF5] transition-[width] duration-700 ease-in-out group-hover:w-[calc(100%-12px)]"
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

          {/* Hero Image */}
          <div className="mt-8 w-full max-w-7xl ">
            <div className="overflow-hidden rounded-[20px]">
              {/* Hero illustration */}
              <Image
                src="/icons/hero.svg"
                alt="Orthodox Christian community gathering"
                width={1280}
                height={717}
                className="block w-full"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
