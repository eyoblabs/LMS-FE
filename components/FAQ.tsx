"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqs } from "@/data/data";

export const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="w-full bg-[#FCFAF5] py-12 md:py-20 lg:py-50">
            <div className="mx-auto flex w-full max-w-[850px] flex-col items-center gap-12 px-4 sm:px-6">
                {/* Header */}
                <header className="flex flex-col items-center gap-3">
                    <h2 className="text-center font-bricolage text-[32px] font-bold leading-tight tracking-[-1px] text-[#292907] sm:text-[40px] md:text-[48px] md:leading-[58px]">
                        Frequently Asked Questions
                    </h2>
                    <p className="max-w-[600px] text-center font-manrope text-[16px] font-normal leading-[26px] text-[#4a4a2e]">
                        Find answers to common questions about our programs, courses, and learning experience
                    </p>
                </header>

                {/* FAQ Items */}
                <div className="flex w-full flex-col gap-3">
                    {faqs.map((faq, index) => (
                        <div
                            key={`faq-${index}`}
                            className="overflow-hidden rounded-xl bg-white transition-all duration-300"
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="flex w-full cursor-pointer items-center gap-4 px-6 py-5 text-left transition-colors duration-200 hover:bg-gray-50"
                                aria-expanded={openIndex === index}
                                aria-controls={`faq-answer-${index}`}
                            >
                                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border border-[#d4d0c8] text-[#292907] transition-transform duration-300">
                                    {openIndex === index ? (
                                        <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                                    ) : (
                                        <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                                    )}
                                </div>
                                <span className="font-manrope text-[16px] font-semibold leading-[24px] text-[#292907]">
                                    {faq.question}
                                </span>
                            </button>

                            <div
                                id={`faq-answer-${index}`}
                                className={`grid transition-all duration-300 ease-in-out ${openIndex === index
                                    ? "grid-rows-[1fr] opacity-100"
                                    : "grid-rows-[0fr] opacity-0"
                                    }`}
                            >
                                <div className="overflow-hidden">
                                    <p className="px-6 pb-5 pl-16 font-manrope text-[14px] font-normal leading-[22px] text-[#717171]">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
