"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { useCourseStore } from "@/stores/useCourseStore";
import { CourseCard } from "@/components/courses/CourseCard";
import { CourseSkeletonGrid } from "@/components/courses/CourseSkeletonGrid";
import { useI18n } from "@/i18n";

export const ShortCourses = () => {
  const router = useRouter();
  const { t } = useI18n();
  const { courses, isLoading, fetchCourses, fetchEnrolledCourses } = useCourseStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    fetchCourses("all", 1, false, 8);
    if (isAuthenticated) {
      fetchEnrolledCourses();
    }
  }, [fetchCourses, fetchEnrolledCourses, isAuthenticated]);

  const displayedCourses = courses.slice(0, 4);

  return (
    <section id="courses" className="w-full bg-[#FCFAF5] pb-[114px] pt-[10px] dark:bg-[#14180f]">
      <div className="mx-auto flex w-full max-w-[1283px] flex-col items-center gap-14 px-4 sm:px-6 lg:px-8">
        <header className="flex w-full flex-col items-center gap-3">
          <h2 className="text-center font-bricolage text-[36px] font-bold leading-tight tracking-[-1px] text-[#292907] md:text-[48px] md:leading-[58px] dark:text-[#ece9dd]">
            {t("landing.courses.title")}
          </h2>
          <p className="max-w-[456px] text-center font-manrope text-base leading-7 text-[#292907] dark:text-[#ece9dd]">
            {t("landing.courses.subtitle")}
          </p>
        </header>

        {isLoading && courses.length === 0 ? (
          <CourseSkeletonGrid count={4} />
        ) : (
          <div className="grid w-full gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {displayedCourses.map((course, index) => (
              <CourseCard
                key={`featured-${course.id || index}`}
                course={course}
                index={index}
              />
            ))}
          </div>
        )}

        <Button
          onClick={() => router.push("/courses")}
          data-testid="button-view-all-courses"
          className="group relative flex h-[52px] cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-[50px] border border-[#282906] bg-[#282906] pl-6 pr-1.5 font-manrope text-base font-medium text-white transition-colors duration-500 hover:text-[#282906]"
        >
          <span className="pointer-events-none absolute inset-y-[5px] right-[6px] w-[40px] rounded-full bg-[#FCFAF5] transition-[width] duration-700 ease-in-out group-hover:w-[calc(100%-12px)]" />
          <span className="relative z-10">{t("landing.courses.viewAll")}</span>
          <div className="relative z-10 flex h-[40px] w-[40px] items-center justify-center rounded-full">
            <Image src="/icons/icon-14.svg" alt={t("landing.courses.arrowAlt")} width={40} height={40} className="block" />
          </div>
        </Button>
      </div>
    </section>
  );
};