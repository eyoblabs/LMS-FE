"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { CheckCircle, Clock, PlayCircle, Sparkles, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { DisplayCourse } from "@/types/course";
import { useCourseStore } from "@/stores/useCourseStore";
import { useI18n } from "@/i18n";

interface CourseCardProps {
  course: DisplayCourse;
  index: number;
}

export function CourseCard({ course, index }: CourseCardProps) {
  const router = useRouter();
  const { t } = useI18n();
  const { id, title, image, duration, lessons, price, rating } = course;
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
            alt={t("landing.courseCard.thumbnailAlt", { title })}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>

        {/* Course Meta Info */}
        <div className="flex flex-col gap-3 px-1 pb-1">
          {/* Metadata Badges: Duration, Lessons, Star Rating */}
          <div className="flex w-full items-center justify-between text-xs">
            <div className="flex items-center gap-3 text-[#575747] dark:text-[#c4c7b8]">
              <span className="inline-flex items-center gap-1 font-manrope text-xs font-medium">
                <Clock className="h-3.5 w-3.5 opacity-70" />
                {duration}
              </span>
              <span className="inline-flex items-center gap-1 font-manrope text-xs font-medium">
                <PlayCircle className="h-3.5 w-3.5 opacity-70" />
                {lessons}
              </span>
            </div>
            {rating ? (
              <div className="inline-flex items-center gap-1 font-manrope text-xs font-semibold text-[#292907] dark:text-[#ece9dd]">
                <Star className="h-3.5 w-3.5 fill-[#d9a441] text-[#d9a441]" />
                <span>{rating}</span>
                {course.reviewCount && course.reviewCount > 0 ? (
                  <span className="text-[11px] text-[#7A8272] dark:text-[#a0a597] font-normal">
                    ({course.reviewCount})
                  </span>
                ) : null}
              </div>
            ) : (
              <div className="inline-flex items-center gap-1 font-manrope text-xs font-medium text-[#7A8272] dark:text-[#a0a597]">
                <Star className="h-3.5 w-3.5 text-[#BABAB4] dark:text-[#404C35]" />
                <span>New</span>
              </div>
            )}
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
                  {t("landing.courseCard.enrolled")}
                </span>
              ) : isFree ? (
                <span className="font-bricolage text-base font-bold text-[#30402C] dark:text-[#a8c99e]">
                  {t("landing.courseCard.free")}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-manrope text-xs font-bold uppercase tracking-wider text-[#b8852d] dark:text-[#d9a441]">
                  <Sparkles className="h-3.5 w-3.5 text-[#d9a441]" />
                  {t("landing.courseCard.premium")}
                </span>
              )}
            </div>
          </div>

          {/* Action Button */}
          <Button
            variant="outline"
            onClick={() => router.push(`/courses/${id}`)}
            data-testid={`button-view-course-${index}`}
            className={`group/btn relative flex h-10 w-full cursor-pointer items-center justify-center overflow-hidden rounded-[40px] border pl-4 pr-11 font-manrope text-xs font-bold tracking-[-0.15px] transition-all duration-300 ${
              isEnrolled
                ? "border-[#30402C] bg-[#30402C]/5 text-[#30402C] hover:border-[#30402C] hover:bg-[#30402C] hover:text-white dark:border-[#a8c99e]/40 dark:bg-[#a8c99e]/10 dark:text-[#a8c99e] dark:hover:bg-[#30402C]"
                : "border-[#babab4] bg-transparent text-[#292907] hover:border-[#7f7a6f] dark:border-[#404c35] dark:text-[#ece9dd] dark:hover:border-[#d9a441]"
            }`}
          >
            <span className="pointer-events-none absolute inset-y-[2px] right-[2px] w-[34px] rounded-full bg-[#d9a441] transition-[width] duration-500 ease-in-out group-hover/btn:w-[calc(100%-4px)]" />
            <span className="relative z-10">
              {isEnrolled ? t("landing.courseCard.viewCourseReviews") : t("landing.courseCard.viewCourse")}
            </span>
            <div className="absolute right-0.5 top-0.5 z-10 flex h-[34px] w-[34px] items-center justify-center rounded-full">
              <Image src="/icons/icon.svg" alt={t("landing.courseCard.arrowAlt")} width={34} height={34} />
            </div>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
