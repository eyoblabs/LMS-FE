"use client";

import Image from "next/image";
import { Aboutfeatures } from "@/data/data";
import { User, Users, Globe, Award } from "lucide-react";
import { useI18n, type TranslationKey } from "@/i18n";

const icons = [
  <User key="0" className="h-5 w-5 text-[#292907] dark:text-[#a3c287]" />,
  <Users key="1" className="h-5 w-5 text-[#292907] dark:text-[#a3c287]" />,
  <Globe key="2" className="h-5 w-5 text-[#292907] dark:text-[#a3c287]" />,
  <Award key="3" className="h-5 w-5 text-[#292907] dark:text-[#a3c287]" />
];

const FEATURE_KEYS: { title: TranslationKey; desc: TranslationKey }[] = [
  { title: "landing.why.feature1Title", desc: "landing.why.feature1Desc" },
  { title: "landing.why.feature2Title", desc: "landing.why.feature2Desc" },
  { title: "landing.why.feature3Title", desc: "landing.why.feature3Desc" },
  { title: "landing.why.feature4Title", desc: "landing.why.feature4Desc" },
];

export const WhyChooseUs = () => {
  const { t } = useI18n();
  return (
    <section className="w-full bg-[#FCFAF5] py-20 lg:py-28 dark:bg-[#14180f]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          <h2 className="text-[#292907] text-[36px] font-bold tracking-[-1px] font-bricolage md:text-[48px] md:leading-[58px] dark:text-[#ece9dd]">
            {t("landing.why.title")}
          </h2>
          <p className="mt-4 max-w-[550px] text-[#4a4a2e] text-base leading-7 font-manrope md:text-lg dark:text-[#c9ccbb]">
            {t("landing.why.subtitle")}
          </p>
        </div>

        {/* 3-Column Layout */}
        <div className="grid grid-cols-1 gap-6 items-stretch lg:grid-cols-[7fr_10fr_7fr] lg:gap-8">

          {/* Left Column - Cards */}
          <div className="flex flex-col gap-6 lg:gap-8">
            {Aboutfeatures.slice(0, 2).map((_, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-start justify-center rounded-[24px] bg-white p-8 shadow-sm md:p-10 dark:bg-[#1e2318]">
                <div className="mb-6 flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#f6f6f6] dark:bg-[#2a3322]">
                  {icons[idx]}
                </div>
                <h3 className="mb-3 text-xl font-bold leading-tight tracking-tight text-[#292907] font-bricolage md:text-[22px] dark:text-[#ece9dd]">
                  {t(FEATURE_KEYS[idx].title)}
                </h3>
                <p className="text-sm leading-7 text-[#4a4a2e] font-manrope md:text-base dark:text-[#c9ccbb]">
                  {t(FEATURE_KEYS[idx].desc)}
                </p>
              </div>
            ))}
          </div>

          {/* Center Column - Image */}
          <div className="relative h-[400px] overflow-hidden rounded-[16px] lg:h-full">
            <Image
              src="/assets/image-16.png"
              alt={t("landing.why.imageAlt")}
              fill
              className="object-cover"
              sizes="(max-width: 486px) 100vw, 33vw"
            />
          </div>

          {/* Right Column - Cards */}
          <div className="flex flex-col gap-6 lg:gap-8">
            {Aboutfeatures.slice(2, 4).map((_, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-start justify-center rounded-[24px] bg-white p-8 shadow-sm md:p-10 dark:bg-[#1e2318]">
                <div className="mb-6 flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#f6f6f6] dark:bg-[#2a3322]">
                  {icons[idx + 2]}
                </div>
                <h3 className="mb-3 text-xl font-bold leading-tight tracking-tight text-[#292907] font-bricolage md:text-[22px] dark:text-[#ece9dd]">
                  {t(FEATURE_KEYS[idx + 2].title)}
                </h3>
                <p className="text-sm leading-7 text-[#4a4a2e] font-manrope md:text-base dark:text-[#c9ccbb]">
                  {t(FEATURE_KEYS[idx + 2].desc)}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
