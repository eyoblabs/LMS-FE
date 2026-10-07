"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowRight, Star } from "lucide-react";
import type { PublicCourseDetail } from "@/types/course";
import { coursePriceText } from "@/stores/courseMappers";

interface CourseSidebarProps {
  course: PublicCourseDetail;
  onEnroll: () => void;
  isEnrolling?: boolean;
}

export function CourseSidebar({ course, onEnroll, isEnrolling = false }: CourseSidebarProps) {
  const isFree = course.isFree || Number(course.price) === 0;
  const isEnrolled = Boolean(course.isEnrolled);
  const priceDisplay = coursePriceText(course.price, course.isFree, course.currency);
  const totalLessons = course.lessons?.length ?? course.lessonsCount ?? 0;

  const infoRows = [
    { label: "Instructor:", value: course.teacherName || "Authorized Instructor", icon: "/icons/write.svg" },
    { label: "Lessons:", value: `${totalLessons} Lessons`, icon: "/icons/play-circle.svg" },
    { label: "Track:", value: course.courseType === "short_term" ? "Short-Term" : "Semester", icon: "/icons/level.svg" },
    { label: "Category:", value: (course.category || "Theology").toUpperCase(), icon: "/icons/language.svg" },
    { label: "Price:", value: priceDisplay, icon: "/icons/file.svg" },
    { label: "Certificate:", value: "Verified Track", icon: "/icons/clock.svg" },
  ];

  return (
    <aside className="w-full max-w-[340px]">
      <Card className="w-full overflow-hidden rounded-2xl border border-[#babab4] bg-[#faf8f2] shadow-none dark:border-[#2a3624] dark:bg-[#1e2318]">
        <CardContent className="flex flex-col gap-8 p-6">
          <section className="flex flex-col gap-6">
            <h3 className="font-bricolage text-xl font-bold text-[#292907] dark:text-[#ece9dd]">Course Information</h3>
            <div className="flex flex-col gap-4">
              {infoRows.map(({ label, value, icon }) => (
                <div
                  key={label}
                  className="flex items-center justify-between border-b border-dashed border-[#babab4] pb-2 text-sm dark:border-[#2a3624]"
                >
                  <div className="flex items-center gap-2">
                    <Image src={icon} alt={label} width={20} height={20} />
                    <span className="font-sans text-[#575757] dark:text-[#a0a597]">{label}</span>
                  </div>
                  <span className="font-sans font-medium text-[#292907] dark:text-[#ece9dd]">{value}</span>
                </div>
              ))}
            </div>
          </section>

          {isEnrolled ? (
            <div className="flex flex-col gap-2.5 w-full">
              <Link
                href={`/dashboard/courses/${course.id}`}
                className="flex h-14 w-full items-center justify-center gap-2 rounded-[40px] bg-[#30402C] font-sans text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#40572D]"
              >
                <span>CONTINUE LEARNING</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("reviews");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-[40px] border border-[#d9a441] bg-[#d9a441]/10 font-sans text-xs font-bold text-[#8a6820] dark:text-[#f3cc78] transition-colors hover:bg-[#d9a441]/20 cursor-pointer"
              >
                <Star className="h-4 w-4 fill-[#d9a441] text-[#d9a441]" />
                <span>WRITE A REVIEW</span>
              </button>
            </div>
          ) : (
            <Button
              variant="outline"
              onClick={onEnroll}
              disabled={isEnrolling}
              className="h-14 w-full rounded-[40px] border-[#292907] bg-transparent font-sans text-sm font-semibold tracking-wide text-[#292907] transition-colors hover:bg-[#292907] hover:text-white disabled:opacity-70 dark:border-[#d9a441] dark:text-[#ece9dd] dark:hover:bg-[#d9a441] dark:hover:text-[#14180f]"
            >
              {isEnrolling ? (
                <Loader2 className="h-5 w-5 animate-spin mx-auto" />
              ) : isFree ? (
                "ENROLL FOR FREE"
              ) : (
                "ENROLL NOW"
              )}
            </Button>
          )}
        </CardContent>
      </Card>
    </aside>
  );
}
