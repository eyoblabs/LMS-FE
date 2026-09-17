"use client";

import { CourseCard } from "@/components/courses/CourseCard";
import type { DisplayCourse } from "@/types/course";

interface RelatedCoursesSectionProps {
  courses: DisplayCourse[];
}

export function RelatedCoursesSection({ courses }: RelatedCoursesSectionProps) {
  if (courses.length === 0) return null;

  return (
    <section className="w-full bg-[#faf8f2] py-16 lg:py-24">
      <div className="mx-auto flex w-full max-w-[1283px] flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <h2 className="font-bricolage text-3xl font-bold text-[#292907] md:text-[40px]">
          Related courses
        </h2>
        <div className="grid w-full gap-8 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course, index) => (
            <CourseCard
              key={`related-${course.id || index}`}
              course={course}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
