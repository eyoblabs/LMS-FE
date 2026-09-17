"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { DisplayCourse } from "@/types/course";

interface CourseCardProps {
  course: DisplayCourse;
  index: number;
}

export function CourseCard({ course, index }: CourseCardProps) {
  const router = useRouter();
  const { id, title, image, duration, lessons, price, category } = course;

  return (
    <Card
      data-testid={`card-course-${index}`}
      className="overflow-hidden rounded-2xl border-0 bg-white pt-1.5 shadow-none transition-shadow duration-300 hover:shadow-md"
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
              <span className="flex items-center gap-1.5 font-manrope text-sm font-medium text-[#292907]">
                <Image src="/icons/clock.svg" alt="Clock" width={16} height={16} />
                {duration}
              </span>
              <span className="flex items-center gap-1.5 font-manrope text-sm font-medium text-[#292907]">
                <Image src="/icons/play-circle.svg" alt="Play" width={16} height={16} />
                {lessons}
              </span>
              <span className="flex items-center rounded-full bg-[#EFF2E5] px-2.5 py-1 font-manrope text-xs font-bold capitalize text-[#30402C]">
                {category}
              </span>
            </div>

            <div className="flex w-full flex-col gap-3">
              <div className="flex min-h-[56px] w-full items-center border-b border-dashed border-[#e7e6e6] px-6 pb-2.5">
                <span className="line-clamp-2 font-bricolage text-2xl font-normal leading-8 text-[#292907]">
                  {title}
                </span>
              </div>
              <div className="flex w-full items-center border-b border-dashed border-[#e7e6e6] px-6 pb-2.5">
                <span className="font-bricolage text-2xl font-bold leading-8 text-[#292907]">
                  {price}
                </span>
              </div>
              <div className="px-4">
                <Button
                  variant="outline"
                  onClick={() => router.push(`/courses/${id}`)}
                  data-testid={`button-view-course-${index}`}
                  className="group relative flex h-12 w-full cursor-pointer items-center justify-center overflow-hidden rounded-[50px] border border-[#babab4] bg-transparent pl-4 pr-14 font-manrope text-sm font-bold tracking-[-0.18px] text-[#292907] transition-all duration-300 hover:border-[#7f7a6f]"
                >
                  <span className="pointer-events-none absolute inset-y-[3px] right-[4px] w-[40px] rounded-full bg-[#d9a441] transition-[width] duration-700 ease-in-out group-hover:w-[calc(100%-8px)]" />
                  <span className="relative z-10">VIEW COURSE</span>
                  <div className="absolute right-1 top-1 z-10 flex h-10 w-10 items-center justify-center rounded-full">
                    <Image src="/icons/icon.svg" alt="Arrow" width={40} height={40} />
                  </div>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
