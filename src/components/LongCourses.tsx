"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { programmes } from "@/data/data";

const PROGRAM_SLUGS = ["arithmetic-studies", "liturgical-music", "qene", "scriptural-studies"];

export const LongCourses = () => {
    const router = useRouter();
    return (
        <section
            id="programs"
            className="relative w-full bg-[#282906] px-4 py-16 md:px-10 xl:px-56"
        >
            {/* Background texture */}
            <div className="absolute inset-x-0 top-4 h-[738px] opacity-[0.08] dark:hidden">
                <Image
                    src="/assets/bg--mask-group-1.png"
                    alt="Background texture"
                    fill
                    className="object-cover"
                />
            </div>

            <div className="relative mx-auto flex max-w-[1290px] flex-col items-center gap-[27px]">
                <header className="flex flex-col items-center gap-10whw">
                    <h2 className="max-w-[579px] text-center font-bricolage text-[36px] font-bold leading-tight tracking-[-1px] text-white md:text-[48px] md:leading-[58px]">
                        Long Term Programmes
                    </h2>
                    <p className="max-w-[456px] text-center font-manrope text-base leading-7 text-[#babab4]">
                        Flexible courses designed to help learners deepen their knowledge through focused and accessible study
                    </p>
                </header>

                <ScrollArea className="w-full whitespace-nowrap">
                    <div className="flex w-max gap-5 pb-4">
                        {programmes.map(({ image, duration, title }, index) => (
                            <Card
                                key={`programme-${index}`}
                                data-testid={`card-programme-${index}`}
                                className="w-[85vw] max-w-[414px] shrink-0 overflow-hidden rounded-2xl border-0 bg-white pt-1.5 shadow-none sm:w-[414px] dark:bg-[#1e2318]"
                            >
                                <CardContent className="flex flex-col items-center gap-4 px-0 pb-6">
                                    <div className="relative h-[302px] w-[calc(100%-16px)] self-center overflow-hidden rounded-2xl">
                                        <Image
                                            src={image}
                                            alt={`Academic program thumbnail for ${title}`}
                                            fill
                                            className="object-cover object-top"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                        />
                                    </div>
                                    <div className="flex w-full flex-col gap-6">
                                        <div className="flex w-full flex-wrap items-center justify-between px-6">
                                            <span className="font-manrope flex items-center gap-1.5 text-sm font-medium text-[#292907] dark:text-[#ece9dd]"> <Image src="/icons/clock.svg" alt="Clock" width={16} height={16} />{duration}</span>
                                            <span className="font-manrope text-xs font-bold text-[#856519] bg-[#FDF6E2] px-2.5 py-1 rounded-full flex items-center dark:bg-[#38301a] dark:text-[#d9b96a]">
                                                Certified Track</span>
                                        </div>
                                        <div className="flex w-full flex-col gap-3">
                                            <div className="relative flex w-full items-center border-b border-dashed border-[#e7e6e6] px-6 pb-2.5 dark:border-[#333a2e]">
                                                <span className="font-['Bricolage_Grotesque',Helvetica] text-2xl font-normal leading-8 text-[#292907] dark:text-[#ece9dd]">
                                                    {title}
                                                </span>
                                            </div>
                                            <div className="px-4">
                                                <Button
                                                    variant="outline"
                                                    data-testid={`button-view-programme-${index}`}
                                                    onClick={() => router.push(`/programs/${PROGRAM_SLUGS[index] || index}`)}
                                                    className="group relative flex h-12 w-full cursor-pointer items-center justify-center overflow-hidden rounded-[50px] border border-[#babab4] bg-transparent pl-4 pr-14 font-manrope text-sm font-bold tracking-[-0.18px] text-[#292907] transition-all duration-300 hover:bg-transparent dark:border-[#6b7062] dark:text-[#ece9dd]"
                                                >
                                                    <span
                                                        className="pointer-events-none absolute inset-y-[3px] right-[4px] w-[40px] rounded-full bg-[#d9a441] transition-[width] duration-700 ease-in-out group-hover:w-[calc(100%-8px)]"
                                                    />
                                                    <span className="relative z-10">VIEW COURSE</span>
                                                    <div className="absolute right-1 top-1 z-10 flex h-10 w-10 items-center justify-center rounded-full">
                                                        <Image
                                                            src="/icons/icon.svg"
                                                            alt="Arrow"
                                                            width={40}
                                                            height={40}
                                                        />
                                                    </div>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                    <ScrollBar orientation="horizontal" />
                </ScrollArea>

                <Button
                    variant="outline"
                    data-testid="button-view-programmes"
                    onClick={() => router.push("/programs")}
                    className="group relative flex h-[48px] w-full max-w-[376px] self-end cursor-pointer items-center justify-center overflow-hidden rounded-[50px] border border-white/20 bg-transparent pl-4 pr-14 font-manrope text-sm font-bold tracking-[-0.18px] text-white transition-all duration-300  hover:bg-transparent hover:text-white"
                >
                    <span
                        className="pointer-events-none absolute inset-y-[3px] right-[4px] w-[40px] rounded-full bg-[#d9a441] transition-[width] duration-700 ease-in-out group-hover:w-[calc(100%-8px)]"
                    />
                    <span className="relative z-10">VIEW PROGRAMMES</span>
                    <div className="absolute right-1 top-1 z-10 flex h-10 w-10 items-center justify-center rounded-full">
                        <Image
                            src="/icons/icon.svg"
                            alt="Arrow"
                            width={40}
                            height={40}
                        />
                    </div>
                </Button>
            </div>
        </section>
    );
};