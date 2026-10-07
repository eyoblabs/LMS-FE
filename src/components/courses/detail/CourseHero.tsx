"use client";

import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowRight, CheckCircle, Star } from "lucide-react";
import type { PublicCourseDetail } from "@/types/course";
import { coursePriceText } from "@/stores/courseMappers";

interface CourseHeroProps {
  course: PublicCourseDetail;
  onEnroll: () => void;
  isEnrolling?: boolean;
}

const stats = ["EOTC Approved Syllabus", "| Verified Certificate Track", "| Comprehensive Learning"];

export function CourseHero({ course, onEnroll, isEnrolling = false }: CourseHeroProps) {
  const isFree = course.isFree || Number(course.price) === 0;
  const isEnrolled = Boolean(course.isEnrolled);

  return (
    <section className="mt-4 flex w-full items-center justify-center bg-[#faf8f2] px-4 py-16 md:px-6 lg:py-24 dark:bg-[#14180f]">
      <div className="grid w-full max-w-[1186px] grid-cols-1 items-stretch gap-10 md:grid-cols-[1fr_minmax(0,495px)] lg:gap-16">
        <Card className="relative h-[300px] w-full overflow-hidden rounded-2xl border-[3px] border-solid border-[#d9a441] bg-transparent shadow-none sm:h-[400px] md:h-[487px]">
          <Image
            src={course.thumbnail && course.thumbnail.trim().length > 0 ? course.thumbnail : "/assets/image-10.png"}
            alt={`Course Study: ${course.title}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </Card>

        <article className="flex flex-col items-start justify-center gap-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1">
            <span className="font-sans text-sm text-[#292907] md:text-base dark:text-[#ece9dd]">Course</span>
            <span className="mx-2 text-[#babab4]">{">"}</span>
            <span className="font-sans text-sm text-[#292907] md:text-base dark:text-[#ece9dd]">Course Details</span>
          </nav>

          <div className="flex flex-col items-start justify-center gap-8 md:gap-12">
            <div className="flex flex-col items-start justify-center gap-6 md:gap-8">
              <h1 className="font-bricolage text-3xl font-bold leading-tight text-[#292907] md:text-5xl md:leading-[48px] dark:text-[#ece9dd]">
                {course.title}
              </h1>
              <div className="flex flex-col items-start justify-center gap-6 md:gap-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  {stats.map((stat) => (
                    <p key={stat} className="font-sans text-sm text-[#292907] dark:text-[#c9ccbb]">{stat}</p>
                  ))}
                </div>
                <div className="flex w-full max-w-[495px] flex-col items-start justify-center gap-2.5">
                  <p className="font-sans text-lg leading-[18px] text-[#292907] dark:text-[#c9ccbb]">
                    A course by{" "}
                    <span className="text-xl font-bold leading-7 text-[#292907] dark:text-[#ece9dd]">
                      {course.teacherName || "Authorized Instructor"}
                    </span>
                  </p>
                  <p className="font-sans text-base text-[#292907] md:text-lg dark:text-[#c9ccbb]">
                    {course.description ||
                      "Gain a deeper understanding of Orthodox theological dogma, patristic teachings, and sacred traditions."}
                  </p>
                </div>
              </div>
            </div>

            {isEnrolled ? (
              <div className="flex flex-col sm:flex-row gap-3 w-full">
                <Link
                  href={`/dashboard/courses/${course.id}`}
                  className="flex h-14 flex-1 items-center justify-center gap-2 rounded-[40px] bg-[#30402C] font-sans text-sm font-semibold tracking-wide text-white transition-all hover:bg-[#40572D]"
                >
                  <CheckCircle className="h-5 w-5 text-[#d9a441]" />
                  <span>CONTINUE LEARNING</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById("reviews");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="flex h-14 items-center justify-center gap-2 rounded-[40px] border border-[#d9a441] bg-[#d9a441]/10 px-6 font-sans text-sm font-semibold text-[#8a6820] dark:text-[#f3cc78] transition-colors hover:bg-[#d9a441]/20 cursor-pointer shrink-0"
                >
                  <Star className="h-4 w-4 fill-[#d9a441] text-[#d9a441]" />
                  <span>RATE & REVIEW</span>
                </button>
              </div>
            ) : (
              <Button
                onClick={onEnroll}
                disabled={isEnrolling}
                className="h-14 w-full rounded-[40px] bg-[#292907] font-sans text-sm font-semibold tracking-wide text-white transition-opacity hover:bg-[#292907]/90 disabled:opacity-75 dark:bg-[#d9a441] dark:text-[#14180f] dark:hover:bg-[#e5b85e]"
              >
                {isEnrolling ? (
                  <Loader2 className="h-5 w-5 animate-spin mx-auto" />
                ) : isFree ? (
                  "ENROLL FOR FREE"
                ) : (
                  `PAY & GET ACCESS — ${coursePriceText(course.price, course.isFree, course.currency)}`
                )}
              </Button>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
