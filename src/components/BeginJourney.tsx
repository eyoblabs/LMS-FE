"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";

export const BeginJourney = () => {
    const { t } = useI18n();

    return (
        <section className="relative w-full overflow-hidden bg-[#FCFAF5] pb-0 pt-16 md:pt-24 dark:bg-[#14180f]">
            {/* Background grid pattern - subtle in light, completely hidden in dark mode */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-0 flex h-full items-start justify-center overflow-hidden opacity-20 dark:hidden">
                <Image
                    src="/assets/bg--mask-group-1.png"
                    alt=""
                    width={1280}
                    height={888}
                    aria-hidden="true"
                    className="w-full max-w-7xl object-cover"
                />
            </div>

            {/* Decorative rounded squares */}
            <div className="pointer-events-none absolute left-[5%] top-[10%] h-[60px] w-[60px] rotate-12 rounded-xl bg-[#e8e5dd] opacity-40 dark:bg-[#333a2e] dark:opacity-20" />
            <div className="pointer-events-none absolute right-[8%] top-[8%] h-[70px] w-[70px] -rotate-6 rounded-xl bg-[#e8e5dd] opacity-50 dark:bg-[#333a2e] dark:opacity-20" />
            <div className="pointer-events-none absolute bottom-[30%] left-[3%] h-[50px] w-[50px] rotate-6 rounded-lg bg-[#e8e5dd] opacity-30 dark:bg-[#333a2e] dark:opacity-15" />
            <div className="pointer-events-none absolute bottom-[35%] right-[4%] h-[55px] w-[55px] -rotate-12 rounded-xl bg-[#e8e5dd] opacity-35 dark:bg-[#333a2e] dark:opacity-15" />

            <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center gap-10 px-4 sm:px-6 lg:px-8">
                {/* Heading */}
                <h2 className="text-center font-bricolage text-[32px] font-bold leading-tight tracking-[-1px] text-[#292907] sm:text-[40px] md:text-[48px] md:leading-[58px] dark:text-[#ece9dd]">
                    {t("landing.begin.title")}
                </h2>

                {/* CTA Buttons */}
                <div className="flex flex-col items-center gap-4 sm:flex-row">
                    {/* Explore Short Courses - Filled */}
                    <Button
                        onClick={() => {
                            const el = document.querySelector("#courses");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="group relative flex h-[48px] cursor-pointer items-center justify-center overflow-hidden rounded-[50px] border border-[#282906] bg-[#282906] pl-6 pr-14 font-manrope text-sm font-bold tracking-[-0.18px] text-white transition-all duration-300 hover:text-[#282906]"
                    >
                        {/* The circle that expands */}
                        <span
                            className="pointer-events-none absolute inset-y-[3px] right-[3px] w-[42px] rounded-full bg-[#FCFAF5] transition-all duration-700 ease-in-out group-hover:w-[calc(100%-6px)]"
                        />
                        <span className="relative z-10">{t("landing.begin.ctaCourses")}</span>
                        <div className="absolute right-[4px] top-[3px] z-10 flex h-[40px] w-[40px] items-center justify-center rounded-full">
                            <Image
                                src="/icons/icon-14.svg"
                                alt={t("landing.courses.arrowAlt")}
                                width={40}
                                height={40}
                            />
                        </div>
                    </Button>

                    {/* View Long-Term Programs - Outlined */}
                    <Button
                        variant="outline"
                        onClick={() => {
                            const el = document.querySelector("#programs");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="group relative flex h-[48px] cursor-pointer items-center justify-center overflow-hidden rounded-[50px] border border-[#282906] bg-[#FAF8F2] pl-6 pr-14 font-manrope text-sm font-bold tracking-[-0.18px] text-[#282906] transition-all duration-300 hover:border-[#282906] hover:bg-[#FAF8F2] hover:text-white dark:border-[#333a2e] dark:bg-[#1e2318] dark:text-[#ece9dd] dark:hover:border-[#d9a441] dark:hover:text-[#d9a441]"
                    >
                        {/* The dark background that expands from the left */}
                        <span
                            className="pointer-events-none absolute inset-y-[3px] left-[3px] w-0 rounded-full bg-[#282906] transition-all duration-700 ease-in-out group-hover:w-[calc(100%-6px)] dark:bg-[#2a3624]"
                        />
                        <span className="relative z-10">{t("landing.begin.ctaPrograms")}</span>
                        {/* Arrow */}
                        <div className="absolute right-[4px] top-[3px] z-10 flex h-[40px] w-[40px] items-center justify-center rounded-full">
                            <Image
                                src="/icons/icon-14.svg"
                                alt={t("landing.courses.arrowAlt")}
                                width={40}
                                height={40}
                            />
                        </div>
                    </Button>
                </div>

                {/* Image mosaic */}
                <div className="relative mt-4 w-full overflow-hidden max-h-[340px] sm:max-h-[400px] md:max-h-[440px]">
                    <Image
                        src="/icons/content.svg"
                        alt={t("landing.begin.imageAlt")}
                        width={1732}
                        height={486}
                        className="w-full"
                        priority
                    />
                    {/* Bottom fade overlay — covers the second row */}
                    <div className="pointer-events-none absolute bottom-0 left-0 h-[60%] w-full bg-gradient-to-t from-[#FCFAF5] via-[#FCFAF5]/95 via-40% to-transparent dark:from-[#14180f] dark:via-[#14180f]/95" />
                </div>
            </div>
        </section>
    );
};
