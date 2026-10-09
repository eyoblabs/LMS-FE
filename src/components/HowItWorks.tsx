"use client"

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { steps } from "@/data/data";
import { useI18n, type TranslationKey } from "@/i18n";

const STEP_TITLE_KEYS: TranslationKey[] = [
    "landing.how.step1Title",
    "landing.how.step2Title",
    "landing.how.step3Title",
    "landing.how.step4Title",
];

const STEP_DESC_KEYS: TranslationKey[] = [
    "landing.how.step1Desc",
    "landing.how.step2Desc",
    "landing.how.step3Desc",
    "landing.how.step4Desc",
];

export const HowItWorks = () => {
    const shouldReduceMotion = useReducedMotion();
    const { t } = useI18n();
    const [visibleStep, setVisibleStep] = useState(0);
    const [movingArrow, setMovingArrow] = useState(-1);

    useEffect(() => {
        if (shouldReduceMotion) return;

        let revealTimer: number;
        let arrowTimer: number;

        const startNextTransition = () => {
            arrowTimer = window.setTimeout(() => {
                setMovingArrow(visibleStep);
                revealTimer = window.setTimeout(() => {
                    setVisibleStep((step) => (step + 1) % steps.length);
                    setMovingArrow(-1);
                }, 1100);
            }, 1800);
        };

        startNextTransition();

        return () => {
            window.clearTimeout(arrowTimer);
            window.clearTimeout(revealTimer);
        };
    }, [shouldReduceMotion, visibleStep]);

    return (
        <section id="how-it-works" className="w-full bg-[#FCFAF5] py-20 sm:py-24 dark:bg-[#14180f]">
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-16 px-4 md:px-6">
                <header className="flex w-full flex-col items-center gap-2">
                    <h2 className="text-center font-bricolage text-[32px] font-bold leading-tight tracking-[-1px] text-[#292907] sm:text-[40px] md:text-[48px] md:leading-[58px] dark:text-[#ece9dd]">
                        <span>{t("landing.how.titleLead")} </span>
                        <span className="font-[family-name:var(--font-pacifico)] text-[32px] font-semibold leading-tight tracking-[-0.4px] text-[#d9a441] sm:text-[40px] md:text-[48px] md:leading-[58px]">
                            {t("landing.how.titleHighlight")}
                        </span>
                        <span> {t("landing.how.titleTrail")}</span>
                    </h2>
                    <p className="max-w-[740px] text-center font-manrope text-[18px] font-normal leading-[26px] text-[#4a4a2e] dark:text-[#c9ccbb]">
                        {t("landing.how.subtitle")}
                    </p>
                </header>

                <div className="relative w-full">
                    {/* These are the original arrow artworks, now revealed one at a time. */}
                    {[
                        { src: "/icons/arrow-shape.svg", className: "left-[18%] top-[22px] w-[148px]" },
                        { src: "/icons/arrow-shape-1.svg", className: "left-[43%] top-[57px] w-[139px]" },
                        { src: "/icons/arrow-shape-1.svg", className: "left-[69%] top-[6px] w-[139px]" },
                    ].map((arrow, index) => (
                        <motion.div
                            key={`workflow-arrow-${index}`}
                            className={`absolute hidden xl:block ${arrow.className}`}
                            initial={false}
                            animate={{
                                opacity: shouldReduceMotion || visibleStep > index || movingArrow === index ? 1 : 0,
                                scale: movingArrow === index ? [0.7, 1.08, 1] : 1,
                                x: movingArrow === index ? [index === 0 ? -18 : -14, 4, 0] : 0,
                            }}
                            transition={{
                                duration: movingArrow === index ? 1.1 : 0.35,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            aria-hidden="true"
                        >
                            <img className="h-auto w-full animate-[float_3s_ease-in-out_infinite]" alt="" src={arrow.src} aria-hidden="true" />
                        </motion.div>
                    ))}

                    <div className="relative grid w-full grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-4">
                        {steps.map((step, index) => {
                            const isVisible = shouldReduceMotion || index <= visibleStep;
                            const isActive = shouldReduceMotion || index === visibleStep;

                            return (
                                <motion.article
                                    key={`step-${index}`}
                                    className={`relative flex flex-col items-center gap-6 ${index === 0
                                        ? "xl:translate-y-0"
                                        : index === 1
                                            ? "xl:translate-y-[92px]"
                                            : index === 2
                                                ? "xl:translate-y-[52px]"
                                                : "xl:translate-y-[-17px]"
                                        }`}
                                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                                    animate={{
                                        opacity: isVisible ? 1 : 0,
                                    }}
                                    transition={{
                                        duration: 0.65,
                                        delay: shouldReduceMotion
                                            ? 0
                                            : isVisible && index === visibleStep && index > 0 ? 0.15 : 0,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    <motion.div
                                        className={`relative z-10 flex h-[78px] w-[78px] items-center justify-center rounded-full border bg-[#faf8f2] transition-colors duration-500 dark:bg-[#1e2318] ${isActive
                                            ? "border-[#d9a441] shadow-[0_0_0_8px_rgba(217,164,65,0.12),0_8px_24px_rgba(41,41,7,0.08)] dark:shadow-[0_0_0_8px_rgba(217,164,65,0.2),0_8px_24px_rgba(0,0,0,0.5)]"
                                            : "border-[#d4d0c8] dark:border-[#333a2e]"
                                            }`}
                                        animate={
                                            shouldReduceMotion
                                                ? undefined
                                                : isActive
                                                    ? { scale: [1, 1.06, 1] }
                                                    : { scale: 1 }
                                        }
                                        transition={
                                            isActive
                                                ? { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
                                                : { duration: 0.3 }
                                        }
                                    >
                                        <step.icon
                                            className={`h-8 w-8 transition-colors duration-500 ${isActive ? "text-[#b48425] dark:text-[#e5b85e]" : "text-[#292907] dark:text-[#ece9dd]"
                                                }`}
                                            strokeWidth={1.5}
                                        />
                                    </motion.div>

                                    <div className={`flex flex-col items-center gap-3 ${index === 3 ? "max-w-[244px]" : "max-w-[254px]"}`}>
                                        <h3 className="text-center font-bricolage text-[20px] font-bold leading-6 tracking-normal text-[#292907] dark:text-[#ece9dd]">
                                            {t(STEP_TITLE_KEYS[index])}
                                        </h3>
                                        <p className="text-center font-manrope text-[14px] font-normal leading-[22px] tracking-normal text-[#717171] dark:text-[#a0a597]">
                                            {t(STEP_DESC_KEYS[index])}
                                        </p>
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};