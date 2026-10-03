"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { CheckCircle, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { DisplayCourse } from "@/types/course";
import { useCourseStore } from "@/stores/useCourseStore";

interface CourseCardProps {
  course: DisplayCourse;
  index: number;
}

export function CourseCard({ course, index }: CourseCardProps) {
  const router = useRouter();
  const { id, title, image, duration, lessons, price, category } = course;
  const { enrolledCourseIds } = useCourseStore();
  const isEnrolled = enrolledCourseIds.includes(id);
  const isFree = course.isFree ?? (price === "Free" || !price || Number(price) === 0);

  return (
    <Card
      data-testid={`card-course-${index}`}
      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#ebe8de] bg-white p-3 shadow-xs transition-all duration-300 hover:border-[#d9a441]/40 hover:shadow-md dark:border-[#2a3624] dark:bg-[#1e2318] dark:hover:border-[#d9a441]/40"
    >
      <CardContent className="flex flex-col gap-3 p-0">
        {/* Compact Thumbnail Banner */}
        <div className="relative h-[175px] w-full overflow-hidden rounded-xl bg-[#f0eee6] dark:bg-[#252c1e]">
          <Image
            src={image}
            alt={`Course thumbnail for ${title}`}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>

        {/* Course Meta Info */}
        <div className="flex flex-col gap-3 px-1 pb-1">
          {/* Metadata Badges */}
          <div className="flex w-full items-center justify-between gap-1 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="flex items-center gap-1 font-manrope text-xs font-medium text-[#575747] dark:text-[#c4c7b8]">
                <Image src="/icons/clock.svg" alt="Clock" width={13} height={13} className="opacity-80" />
                {duration}
              </span>
              <span className="flex items-center gap-1 font-manrope text-xs font-medium text-[#575747] dark:text-[#c4c7b8]">
                <Image src="/icons/play-circle.svg" alt="Play" width={13} height={13} className="opacity-80" />
                {lessons}
              </span>
            </div>
            <span className="rounded-full bg-[#EFF2E5] px-2 py-0.5 font-manrope text-[11px] font-bold capitalize text-[#30402C] dark:bg-[#2b3827] dark:text-[#a8c99e]">
              {category}
            </span>
          </div>

          {/* Title & Status */}
          <div className="flex flex-col gap-1.5 border-b border-dashed border-[#e7e6e6] pb-2.5 dark:border-[#2a3624]">
            <h3 className="line-clamp-2 min-h-[42px] font-bricolage text-[17px] font-semibold leading-snug text-[#292907] transition-colors group-hover:text-[#b8852d] dark:text-[#ece9dd]">
              {title}
            </h3>
            <div className="flex items-center min-h-[26px]">
              {isEnrolled ? (
                <span className="inline-flex items-center gap-1.5 font-manrope text-xs font-bold text-[#30402C] dark:text-[#a8c99e]">
                  <CheckCircle className="h-3.5 w-3.5 text-[#30402C] dark:text-[#a8c99e]" />
                  Enrolled
                </span>
              ) : isFree ? (
                <span className="font-bricolage text-base font-bold text-[#30402C] dark:text-[#a8c99e]">
                  Free
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-manrope text-xs font-bold uppercase tracking-wider text-[#b8852d] dark:text-[#d9a441]">
                  <Sparkles className="h-3.5 w-3.5 text-[#d9a441]" />
                  Premium
                </span>
              )}
            </div>
          </div>

          {/* Action Button */}
          <Button
            variant="outline"
            onClick={() => router.push(isEnrolled ? "/dashboard" : `/courses/${id}`)}
            data-testid={`button-view-course-${index}`}
            className={`group/btn relative flex h-10 w-full cursor-pointer items-center justify-center overflow-hidden rounded-[40px] border pl-4 pr-11 font-manrope text-xs font-bold tracking-[-0.15px] transition-all duration-300 ${
              isEnrolled
                ? "border-[#30402C] bg-[#30402C]/5 text-[#30402C] hover:border-[#30402C] hover:bg-[#30402C] hover:text-white dark:border-[#a8c99e]/40 dark:bg-[#a8c99e]/10 dark:text-[#a8c99e] dark:hover:bg-[#30402C]"
                : "border-[#babab4] bg-transparent text-[#292907] hover:border-[#7f7a6f] dark:border-[#404c35] dark:text-[#ece9dd] dark:hover:border-[#d9a441]"
            }`}
          >
            <span className="pointer-events-none absolute inset-y-[2px] right-[2px] w-[34px] rounded-full bg-[#d9a441] transition-[width] duration-500 ease-in-out group-hover/btn:w-[calc(100%-4px)]" />
            <span className="relative z-10">
              {isEnrolled ? "CONTINUE LEARNING" : "VIEW COURSE"}
            </span>
            <div className="absolute right-0.5 top-0.5 z-10 flex h-[34px] w-[34px] items-center justify-center rounded-full">
              <Image src="/icons/icon.svg" alt="Arrow" width={34} height={34} />
            </div>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
