"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { teachers } from "@/data/data";
import { useI18n, type TranslationKey } from "@/i18n";

const ROLE_KEYS: TranslationKey[] = [
    "landing.teachers.role1",
    "landing.teachers.role2",
    "landing.teachers.role3",
    "landing.teachers.role4",
];

export const Teachers = ({ className }: { className?: string } = {}) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const { t } = useI18n();

    const handleDotClick = (index: number) => {
        setActiveIndex(index);
        const card = document.getElementById(`teacher-card-${index}`);
        if (card) {
            card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        }
    };

    return (
        <section className={`w-full bg-[#FCFAF5] pb-20 dark:bg-[#14180f] ${className || "pt-[163px]"}`}>
            <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center justify-center gap-14 px-4 sm:px-6 lg:px-8">
                <header className="flex w-full flex-col items-center gap-3">
                    <h2 className="text-center font-bricolage text-[32px] font-bold leading-tight tracking-[-1px] text-[#292907] sm:text-[40px] md:text-[48px] md:leading-[58px] dark:text-[#ece9dd]">
                        {t("landing.teachers.title")}
                    </h2>
                    <p className="max-w-[740px] text-center font-manrope text-base font-normal leading-[26px] text-[#292907] dark:text-[#ece9dd]">
                        {t("landing.teachers.subtitle")}
                    </p>
                </header>

                <ScrollArea className="w-full whitespace-nowrap">
                    <div className="flex w-max gap-6 pb-4">
                        {teachers.map(({ image, name }, index) => (
                            <article
                                id={`teacher-card-${index}`}
                                key={`teacher-${index}`}
                                data-testid={`card-teacher-${index}`}
                                className="relative h-[518px] w-[410px] overflow-hidden rounded-2xl"
                            >
                                <Image
                                    src={image}
                                    alt={name}
                                    fill
                                    className="object-cover object-center"
                                />
                                {/* Gradient overlay */}
                                <div className="absolute inset-0 rounded-2xl bg-[linear-gradient(180deg,rgba(0,0,0,0)_44%,rgba(0,0,0,1)_100%)]" />
                                {/* Name & role */}
                                <div className="absolute bottom-7 left-6 flex flex-col items-start gap-1">
                                    <h3 className="[font-family:'Manrope',Helvetica] text-xl font-bold leading-7 tracking-[0] text-white">
                                        {name}
                                    </h3>
                                    <p className="[font-family:'Manrope',Helvetica] text-lg font-normal leading-[26px] text-[#c6c5c5]">
                                        {t(ROLE_KEYS[index])}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                    <ScrollBar orientation="horizontal" />
                </ScrollArea>

                {/* Pagination dots */}
                <div className="flex items-center justify-center gap-2 pt-4">
                    {teachers.map((_, i) => (
                        <button
                            key={`dot-${i}`}
                            onClick={() => handleDotClick(i)}
                            aria-label={t("landing.teachers.goTo", { n: i + 1 })}
                            className={`h-2.5 rounded-full transition-all duration-300 ${i === activeIndex
                                ? "w-6 bg-[#292907] dark:bg-[#ece9dd]"
                                : "w-2.5 bg-[#d9d9d9] hover:bg-[#a0a0a0] dark:bg-[#333a2e] dark:hover:bg-[#6b7062]"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};