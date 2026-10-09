"use client";

import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BeginJourney } from "@/components/BeginJourney";
import { Button } from "@/components/ui/button";
import { courseTabs } from "@/data/data";
import { useAuthStore } from "@/stores/authStore";
import { useCourseStore } from "@/stores/useCourseStore";
import { CourseCard } from "@/components/courses/CourseCard";
import { CourseSkeletonGrid } from "@/components/courses/CourseSkeletonGrid";
import { CourseEmptyState } from "@/components/courses/CourseEmptyState";
import { CourseErrorState } from "@/components/courses/CourseErrorState";
import { CoursePagination } from "@/components/courses/CoursePagination";
import { useI18n, type TranslationKey } from "@/i18n";

const TAB_LABEL_KEYS: Record<string, TranslationKey> = {
  all: "landing.coursesPage.tabAll",
  theology: "landing.coursesPage.tabTheology",
  language: "landing.coursesPage.tabLanguage",
  liturgy: "landing.coursesPage.tabLiturgy",
  history: "landing.coursesPage.tabHistory",
};

export default function CoursesPage() {
  const { t } = useI18n();
  const {
    courses,
    activeCategory,
    page,
    pageSize,
    totalCount,
    isLoading,
    error,
    fetchCourses,
    fetchEnrolledCourses,
    setCategory,
    setPage,
  } = useCourseStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    fetchCourses(activeCategory, 1, false, 8);
    if (isAuthenticated) {
      fetchEnrolledCourses();
    }
  }, [activeCategory, fetchCourses, fetchEnrolledCourses, isAuthenticated]);

  return (
    <main className="flex min-h-screen flex-col bg-[#faf8f2] dark:bg-[#14180f]">
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-4 pb-10 pt-28 text-center md:pt-36">
        <h1 className="mb-6 max-w-3xl font-bricolage text-3xl font-bold leading-tight text-[#292907] sm:text-4xl md:text-[48px] md:leading-[58px] dark:text-[#ece9dd]">
          {t("landing.coursesPage.titleLead")}{" "}
          <span className="text-[#d9a441]">{t("landing.coursesPage.titleHighlight")}</span> {t("landing.coursesPage.titleTrail")}
        </h1>
        <p className="max-w-[842px] font-bricolage text-lg leading-[26px] text-[#292907] md:text-2xl dark:text-[#c9ccbb]">
          {t("landing.coursesPage.subtitle")}
        </p>
      </section>

      {/* Category Tabs */}
      <section
        aria-label={t("landing.coursesPage.categoriesAria")}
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
                    ? "border-[#282906] bg-[#282906] text-[#faf8f2] hover:bg-[#282906] hover:text-[#faf8f2] dark:border-[#d9a441] dark:bg-[#d9a441] dark:text-[#14180f]"
                    : "border-[#babab4] bg-transparent text-[#292907] hover:border-[#282906] hover:text-[#292907] dark:border-[#384330] dark:text-[#ece9dd] dark:hover:border-[#d9a441] dark:hover:text-[#d9a441]"
                }`}
              >
                {t(TAB_LABEL_KEYS[tab.id] ?? "landing.coursesPage.tabAll")}
              </Button>
            );
          })}
        </div>
      </section>

      {/* Course Cards Grid */}
      <section id="courses-catalog" className="mx-auto w-full max-w-[1283px] px-4 pb-16 sm:px-6 lg:px-8">
        {isLoading && <CourseSkeletonGrid count={8} />}

        {!isLoading && error && (
          <CourseErrorState
            error={error}
            onRetry={() => fetchCourses(activeCategory, 1, false, 8)}
          />
        )}

        {!isLoading && !error && courses.length === 0 && (
          <CourseEmptyState
            activeCategory={activeCategory}
            onResetCategory={() => setCategory("all")}
          />
        )}

        {!isLoading && !error && courses.length > 0 && (
          <>
            <div className="grid w-full gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {courses.map((course, index) => (
                <CourseCard key={`course-${course.id || index}`} course={course} index={index} />
              ))}
            </div>

            {/* Pagination Controls */}
            <CoursePagination
              currentPage={page}
              totalCount={totalCount}
              pageSize={pageSize}
              onPageChange={(newPage) => {
                setPage(newPage);
                const section = document.getElementById("courses-catalog");
                if (section) {
                  section.scrollIntoView({ behavior: "smooth" });
                } else {
                  window.scrollTo({ top: 350, behavior: "smooth" });
                }
              }}
              isLoading={isLoading}
            />
          </>
        )}
      </section>

      {/* Begin Journey Section */}
      <BeginJourney />

      {/* Footer */}
      <Footer />
    </main>
  );
}
