"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BeginJourney } from "@/components/BeginJourney";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { allCourses as fallbackCourses, courseTabs } from "@/data/data";
import { useRouter } from "next/navigation";
import axiosInstance from "@/lib/axios";

interface DisplayCourse {
  id: string;
  image: string;
  duration: string;
  lessons: string;
  title: string;
  price: string;
  category: string;
}

export default function CoursesPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("all");
  const [courses, setCourses] = useState<DisplayCourse[]>(() =>
    fallbackCourses.map((c, index) => ({
      id: `${index + 1}`,
      ...c,
    }))
  );

  useEffect(() => {
    let active = true;
    async function loadCourses() {
      try {
        const res = await axiosInstance.get('/courses');
        const apiData = res.data?.results || res.data;
        if (active && Array.isArray(apiData) && apiData.length > 0) {
          interface ApiCourseItem {
            id?: string;
            thumbnail?: string;
            duration?: string;
            lessonsCount?: number;
            title?: string;
            isFree?: boolean;
            price?: number | string;
            courseType?: string;
            category?: string;
          }
          const mapped: DisplayCourse[] = (apiData as ApiCourseItem[]).map((c, index) => ({
            id: c.id || `${index + 1}`,
            image: c.thumbnail || fallbackCourses[index % fallbackCourses.length].image,
            duration: c.duration || "10 hours 20 min",
            lessons: c.lessonsCount ? `${c.lessonsCount} Lessons` : "21 Lessons",
            title: c.title || "Course Title",
            price: c.isFree ? "Free" : (c.price ? `$ ${c.price}` : "Free"),
            category: (c.courseType === "short_term" || c.category === "short_term") ? "short_term" : "theology",
          }));
          setCourses(mapped);
        }
      } catch {
        // Graceful fallback to verified ecclesiastical catalog
      }
    }
    loadCourses();
    return () => {
      active = false;
    };
  }, []);

  const filteredCourses =
    activeTab === "all"
      ? courses
      : courses.filter((c) => c.category === activeTab);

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
            const isActive = activeTab === tab.id;
            return (
              <Button
                key={tab.id}
                type="button"
                variant="ghost"
                onClick={() => setActiveTab(tab.id)}
                className={`h-auto rounded-[40px] border px-8 py-3.5 font-sans text-sm font-medium leading-5 tracking-normal whitespace-nowrap transition-colors duration-300 hover:bg-transparent md:px-12 ${isActive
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
        <div className="grid w-full gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filteredCourses.map(({ id, title, image, duration, lessons, price }, index) => (
            <Card
              key={`course-${id || index}`}
              data-testid={`card-course-${index}`}
              className="overflow-hidden rounded-2xl border-0 bg-white pt-1.5 shadow-none transition-shadow duration-300 hover:shadow-md"
            >
              <CardContent className="flex flex-col items-center gap-4 px-0 pb-6">
                {/* Course Image */}
                <div className="relative h-[302px] w-[calc(100%-16px)] self-center overflow-hidden rounded-2xl">
                  <Image
                    src={image}
                    alt={`Course thumbnail for ${title}`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                </div>

                {/* Course Info */}
                <div className="flex w-full flex-col gap-6">
                  <div className="flex w-full flex-col gap-4">
                    {/* Meta: Duration, Lessons, Rating */}
                    <div className="flex w-full flex-wrap items-center justify-between gap-y-2 px-6">
                      <span className="flex items-center gap-1.5 font-manrope text-sm font-medium text-[#292907]">
                        <Image
                          src="/icons/clock.svg"
                          alt="Clock"
                          width={16}
                          height={16}
                        />
                        {duration}
                      </span>
                      <span className="flex items-center gap-1.5 font-manrope text-sm font-medium text-[#292907]">
                        <Image
                          src="/icons/play-circle.svg"
                          alt="Play"
                          width={16}
                          height={16}
                        />
                        {lessons}
                      </span>
                      <span className="flex items-center font-manrope text-xs font-bold text-[#30402C] bg-[#EFF2E5] px-2.5 py-1 rounded-full">
                        Church Curriculum
                      </span>
                    </div>

                    {/* Title + Price + Button */}
                    <div className="flex w-full flex-col gap-3">
                      <div className="flex w-full items-center border-b border-dashed border-[#e7e6e6] px-6 pb-2.5">
                        <span className="font-bricolage text-2xl font-normal leading-8 text-[#292907]">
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

        {/* MORE Button */}
        <div className="mt-14 flex w-full justify-center">
          <Button className="group relative flex h-[52px] cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-[50px] border border-[#282906] bg-[#282906] pl-6 pr-1.5 font-manrope text-base font-medium text-white transition-colors duration-500 hover:text-[#282906]">
            <span className="pointer-events-none absolute inset-y-[5px] right-[6px] w-[40px] rounded-full bg-[#FCFAF5] transition-[width] duration-700 ease-in-out group-hover:w-[calc(100%-12px)]" />
            <span className="relative z-10">MORE</span>
            <div className="relative z-10 flex h-[40px] w-[40px] items-center justify-center rounded-full">
              <Image
                src="/icons/icon-14.svg"
                alt="Arrow"
                width={40}
                height={40}
                className="block"
              />
            </div>
          </Button>
        </div>
      </section>

      {/* Begin Journey Section */}
      <BeginJourney />

      {/* Footer */}
      <Footer />
    </main>
  );
}
