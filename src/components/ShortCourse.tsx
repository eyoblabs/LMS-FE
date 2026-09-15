"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { shortCourses } from "@/data/data";
import { useRouter } from "next/navigation";


export const ShortCourses = () => {
  const router = useRouter();
  return (
    <section id="courses" className="w-full bg-[#FCFAF5] pb-[114px] pt-[10px] dark:bg-[#14180f]">
      <div className="mx-auto flex w-full max-w-[1283px] flex-col items-center gap-14 px-4 sm:px-6 lg:px-8">
        <header className="flex w-full flex-col items-center gap-3">
          <h2 className="text-center font-bricolage text-[36px] font-bold leading-tight tracking-[-1px] text-[#292907] md:text-[48px] md:leading-[58px] dark:text-[#ece9dd]">
            Short Courses
          </h2>
          <p className="max-w-[456px] text-center font-manrope text-base leading-7 text-[#292907] dark:text-[#ece9dd]">
            Flexible courses designed to help learners deepen their knowledge
            through focused and accessible study
          </p>
        </header>

        <div className="grid w-full gap-8 md:grid-cols-2 xl:grid-cols-3">
          {shortCourses.map(({ image, duration, lessons, rating, title, price }, index) => (
            <Card
              key={`short-course-${index}`}
              data-testid={`card-course-${index}`}
              className="overflow-hidden rounded-2xl border-0 bg-white pt-1.5 shadow-none dark:bg-[#1e2318]"
            >
              <CardContent className="flex flex-col items-center gap-4 px-0 pb-6">
                <div className="relative h-[302px] w-[calc(100%-16px)] self-center overflow-hidden rounded-2xl">
                  <Image
                    src={image}
                    alt={`Course thumbnail for ${title}`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                </div>
                <div className="flex w-full flex-col gap-6">
                  <div className="flex w-full flex-col gap-4">
                    <div className="flex w-full flex-wrap items-center justify-between gap-y-2 px-6">
                      <span className="font-manrope flex items-center gap-1.5 text-sm font-medium text-[#292907] dark:text-[#ece9dd]">
                        <Image src="/icons/clock.svg" alt="Clock" width={16} height={16} />
                        {duration}
                      </span>
                      <span className="font-manrope flex items-center gap-1.5 text-sm font-medium text-[#292907] dark:text-[#ece9dd]">
                        <Image src="/icons/play-circle.svg" alt="Play" width={16} height={16} />
                        {lessons}
                      </span>
                      <span className="font-manrope flex items-center text-xs font-bold text-[#30402C] bg-[#EFF2E5] px-2.5 py-1 rounded-full dark:bg-[#24301d] dark:text-[#a9c79b]">
                        Church Curriculum
                      </span>
                    </div>
                    <div className="flex w-full flex-col gap-3">
                      <div className="flex w-full items-center border-b border-dashed border-[#e7e6e6] px-6 pb-2.5 dark:border-[#333a2e]">
                        <span className="font-bricolage text-2xl font-normal leading-8 text-[#292907] dark:text-[#ece9dd]">
                          {title}
                        </span>
                      </div>
                      <div className="flex w-full items-center border-b border-dashed border-[#e7e6e6] px-6 pb-2.5 dark:border-[#333a2e]">
                        <span className="font-bricolage text-2xl font-bold leading-8 text-[#292907] dark:text-[#ece9dd]">
                          {price}
                        </span>
                      </div>
                      <div className="px-4">
                        <Button
                          variant="outline"
                          onClick={() => router.push("/courses/1")}
                          data-testid={`button-view-course-${index}`}
                          className="group relative flex h-12 w-full cursor-pointer items-center justify-center overflow-hidden rounded-[50px] border border-[#babab4] bg-transparent pl-4 pr-14 font-manrope text-sm font-bold tracking-[-0.18px] text-[#292907] transition-all duration-300 hover:border-[#7f7a6f] dark:border-[#6b7062] dark:text-[#ece9dd] dark:hover:border-[#a8ab9d]"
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
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Button
          data-testid="button-view-all-courses"
          className="group relative flex h-[52px] cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-[50px] border border-[#282906] bg-[#282906] pl-6 pr-1.5 font-manrope text-base font-medium text-white transition-colors duration-500 hover:text-[#282906]"
        >
          <span
            className="pointer-events-none absolute inset-y-[5px] right-[6px] w-[40px] rounded-full bg-[#FCFAF5] transition-[width] duration-700 ease-in-out group-hover:w-[calc(100%-12px)]"
          />
          <span className="relative z-10">VIEW ALL COURSES</span>
          <div className="relative z-10 flex h-[40px] w-[40px] items-center justify-center rounded-full">
            <Image src="/icons/icon-14.svg" alt="Arrow" width={40} height={40} className="block" />
          </div>
        </Button>
      </div>
    </section>
  );
};