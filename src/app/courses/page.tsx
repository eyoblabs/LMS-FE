"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BeginJourney } from "@/components/BeginJourney";
import { Button } from "@/components/ui/button";
import { courseTabs } from "@/data/data";
import { useCourseStore } from "@/stores/useCourseStore";
import { CourseCard } from "@/components/courses/CourseCard";
import { CourseSkeletonGrid } from "@/components/courses/CourseSkeletonGrid";
import { CourseEmptyState } from "@/components/courses/CourseEmptyState";
import { CourseErrorState } from "@/components/courses/CourseErrorState";
import { Loader2 } from "lucide-react";

export default function CoursesPage() {
  const {
    courses,
    activeCategory,
    hasMore,
    isLoading,
    isLoadingMore,
    error,
    fetchCourses,
    setCategory,
    loadMore,
  } = useCourseStore();

  useEffect(() => {
    fetchCourses(activeCategory, 1, false);
  }, [activeCategory, fetchCourses]);

  return (
    <main className="flex min-h-screen flex-col bg-[#faf8f2]">
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-4 pb-10 pt-28 text-center md:pt-36">
        <h1 className="mb-6 max-w-3xl font-bricolage text-3xl font-bold leading-tight text-[#292907] sm:text-4xl md:text-[48px] md:leading-[58px]">
          Deepen your understanding of{" "}
          <span className="text-[#d9a441]">Orthodox teachings</span> with
          courses.
        </h1>
        <p className="max-w-[842px] font-bricolage text-lg leading-[26px] text-[#292907] md:text-2xl">
          Flexible and practical courses designed to help learners deepen their
          knowledge and strengthen their understanding of Orthodox teachings
        </p>
      </section>

      {/* Category Tabs */}
      <section
        aria-label="Course categories"
        className="flex w-full items-center justify-center px-4 pb-12"
      >
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6">
          {courseTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <Button
                key={tab.id}
                type="button"
                variant="ghost"
                onClick={() => setCategory(tab.id)}
                className={`h-auto rounded-[40px] border px-8 py-3.5 font-sans text-sm font-medium leading-5 tracking-normal whitespace-nowrap transition-colors duration-300 hover:bg-transparent md:px-12 ${
                  isActive
                    ? "border-[#282906] bg-[#282906] text-[#faf8f2] hover:bg-[#282906] hover:text-[#faf8f2]"
                    : "border-[#babab4] bg-transparent text-[#292907] hover:border-[#282906] hover:text-[#292907]"
                }`}
              >
                {tab.label}
              </Button>
            );
          })}
        </div>
      </section>

      {/* Course Cards Grid */}
      <section className="mx-auto w-full max-w-[1283px] px-4 pb-16 sm:px-6 lg:px-8">
        {isLoading && <CourseSkeletonGrid />}

        {!isLoading && error && (
          <CourseErrorState
            error={error}
            onRetry={() => fetchCourses(activeCategory, 1, false)}
          />
        )}

        {!isLoading && !error && courses.length === 0 && (
          <CourseEmptyState
            activeCategory={activeCategory}
            onResetCategory={() => setCategory("all")}
          />
        )}

        {!isLoading && !error && courses.length > 0 && (
          <div className="grid w-full gap-8 md:grid-cols-2 xl:grid-cols-3">
            {courses.map((course, index) => (
              <CourseCard key={`course-${course.id || index}`} course={course} index={index} />
            ))}
          </div>
        )}

        {/* MORE Button */}
        {!isLoading && hasMore && (
          <div className="mt-14 flex w-full justify-center">
            <Button
              onClick={loadMore}
              disabled={isLoadingMore}
              className="group relative flex h-[52px] cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-[50px] border border-[#282906] bg-[#282906] pl-6 pr-1.5 font-manrope text-base font-medium text-white transition-colors duration-500 hover:text-[#282906] disabled:opacity-75"
            >
              <span className="pointer-events-none absolute inset-y-[5px] right-[6px] w-[40px] rounded-full bg-[#FCFAF5] transition-[width] duration-700 ease-in-out group-hover:w-[calc(100%-12px)]" />
              <span className="relative z-10">
                {isLoadingMore ? "LOADING..." : "MORE"}
              </span>
              <div className="relative z-10 flex h-[40px] w-[40px] items-center justify-center rounded-full">
                {isLoadingMore ? (
                  <Loader2 className="h-5 w-5 animate-spin text-white group-hover:text-[#282906]" />
                ) : (
                  <Image
                    src="/icons/icon-14.svg"
                    alt="Arrow"
                    width={40}
                    height={40}
                    className="block"
                  />
                )}
              </div>
            </Button>
          </div>
        )}
      </section>

      {/* Begin Journey Section */}
      <BeginJourney />

      {/* Footer */}
      <Footer />
    </main>
  );
}
