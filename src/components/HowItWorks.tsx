import Image from "next/image";
import { steps } from "@/data/data";

export const HowItWorks = () => {
    return (
        <section className="w-full  bg-[#FCFAF5] py-20">
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-16 px-4 md:px-6">
                <header className="flex w-full flex-col items-center gap-2">
                    <h2 className="text-center font-bricolage text-[32px] font-bold leading-tight tracking-[-1px] text-[#292907] sm:text-[40px] md:text-[48px] md:leading-[58px]">
                        <span>Start Learning in </span>
                        <span className="font-[family-name:var(--font-pacifico)] text-[32px] font-semibold leading-tight tracking-[-0.4px] text-[#d9a441] sm:text-[40px] md:text-[48px] md:leading-[58px]">Four</span>
                        <span> Simple Steps</span>
                    </h2>
                    <p className="max-w-[740px] text-center font-manrope text-[18px] font-normal leading-[26px] text-[#4a4a2e]">
                        Join our learning community and begin your journey through structured Orthodox education
                    </p>
                </header>

                <div className="relative grid w-full grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-4">
                    <Image className="absolute left-[18%] top-[22px] hidden w-[148px] xl:block animate-[float_3s_ease-in-out_infinite]" alt="Arrow shape" src="/icons/arrow-shape.svg" height={148} width={148} />
                    <Image className="absolute left-[43%] top-[57px] hidden w-[139px] xl:block animate-[float_3s_ease-in-out_infinite_0.5s]" alt="Arrow shape" src="/icons/arrow-shape-1.svg" height={139} width={139} />
                    <Image className="absolute left-[69%] top-[6px] hidden w-[139px] xl:block animate-[float_3s_ease-in-out_infinite_1s]" alt="Arrow shape" src="/icons/arrow-shape-1.svg" height={139} width={139} />

                    {steps.map((step, index) => (
                        <article
                            key={step.title}
                            className={`flex flex-col items-center gap-6 ${index === 0 ? "xl:translate-y-0"
                                : index === 1 ? "xl:translate-y-[92px]"
                                    : index === 2 ? "xl:translate-y-[52px]"
                                        : "xl:translate-y-[-17px]"
                                }`}
                        >
                            <div className="flex h-[78px] w-[78px] items-center justify-center rounded-full border border-[#d4d0c8] bg-[#faf8f2]">
                                <step.icon className="h-8 w-8 text-[#292907]" strokeWidth={1.5} />
                            </div>
                            <div className={`flex flex-col items-center gap-3 ${index === 3 ? "max-w-[244px]" : "max-w-[254px]"}`}>
                                <h3 className="text-center font-bricolage text-[20px] font-bold leading-6 tracking-normal text-[#292907]">
                                    {step.title}
                                </h3>
                                <p className="text-center font-manrope text-[14px] font-normal leading-[22px] tracking-normal text-[#717171]">
                                    {step.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}