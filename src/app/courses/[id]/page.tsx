"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuthStore } from "@/stores/authStore";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, } from "@/components/ui/accordion";
import { ArrowUp } from "lucide-react";
import { toast } from "sonner";
import { useRouter, useParams, notFound } from "next/navigation";
import { relatedCourses, modules, courseInformation, allCourses } from "@/data/data";
import axiosInstance from "@/lib/axios";

// Authentic Course Metadata
const breadcrumbItems = ["Course", "Course Details"];
const courseStats = ["EOTC Approved Syllabus", "| Verified Certificate Track", "| 21 Guided Modules"];
const review = {
  text: "An authentic theological curriculum structured to deepen understanding of Orthodox dogma, scriptural commentary, and ecclesiastical tradition. Carefully prepared and reviewed by experienced clergy educators.",
  name: "Ecclesiastical Curriculum Review",
  role: "Gubaye Bet Academic Committee",
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default function CourseDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const rawId = typeof params?.id === "string" ? params.id : "";

  const isNumeric = /^\d+$/.test(rawId);
  const isUuid = UUID_REGEX.test(rawId);

  // If the course ID is neither a recognized index nor a UUID, trigger 404
  if (!rawId || (!isNumeric && !isUuid)) {
    notFound();
  }

  if (isNumeric) {
    const idx = parseInt(rawId, 10) - 1;
    if (idx < 0 || idx >= allCourses.length) {
      notFound();
    }
  }

  const [showBackToTop, setShowBackToTop] = useState(false);
  const [openModule, setOpenModule] = useState<string[]>(["module-1"]);

  const [course, setCourse] = useState(() => {
    if (isNumeric) {
      const idx = parseInt(rawId, 10) - 1;
      return {
        title: allCourses[idx]?.title || "Mariology (ነገረ ማርያም)",
        description: "Gain a deeper understanding of Holy Scripture, patristic tradition, and ecclesiastical history in this guided Orthodox learning track.",
        thumbnail: allCourses[idx]?.image || "/assets/image-10.png",
        teacherName: "Betremaryam abebaw",
        price: allCourses[idx]?.price || "Free",
      };
    }
    return null;
  });
  const [isLoading, setIsLoading] = useState(isUuid);

  useEffect(() => {
    let isSubscribed = true;
    if (isUuid) {
      axiosInstance.get(`/courses/${rawId}`)
        .then((res) => {
          if (isSubscribed && res.data) {
            const data = res.data;
            setCourse({
              title: data.title,
              description: data.description || "Comprehensive theological track prepared for guided study.",
              thumbnail: data.thumbnail || "/assets/image-10.png",
              teacherName: data.teacherName || "Betremaryam abebaw",
              price: data.isFree ? "Free" : (data.price ? `$ ${data.price}` : "Free"),
            });
            setIsLoading(false);
          }
        })
        .catch(() => {
          if (isSubscribed) {
            notFound();
          }
        });
    }
    return () => {
      isSubscribed = false;
    };
  }, [isUuid, rawId]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const { isAuthenticated } = useAuthStore();

  const handleEnroll = () => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    toast("Enrollment requested!", {
      description: "We'll be in touch shortly to complete your enrollment.",
    });
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#FAF8F2] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#292907] border-t-transparent" />
          <p className="font-manrope text-sm font-semibold text-[#292907]">Loading course syllabus...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="relative w-full overflow-x-hidden bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="flex w-full items-center justify-center bg-[#faf8f2] px-4 py-16 md:px-6 lg:py-24 mt-4">
        <div className="grid w-full max-w-[1186px] grid-cols-1 items-stretch gap-10 md:grid-cols-[1fr_minmax(0,495px)] lg:gap-16">
          {/* Course Image */}
          <Card className="relative h-[300px] w-full overflow-hidden rounded-2xl border-[3px] border-solid border-[#d9a441] bg-transparent shadow-none sm:h-[400px] md:h-[487px]">
            <Image
              src={course?.thumbnail || "/assets/image-10.png"}
              alt={`Course Study: ${course?.title || "Course"}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </Card>

          {/* Hero Details */}
          <article className="flex flex-col items-start justify-center gap-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1">
              {breadcrumbItems.map((item, index) => (
                <span
                  key={item}
                  className="font-sans text-sm text-[#292907] md:text-base"
                >
                  {item}
                  {index < breadcrumbItems.length - 1 && (
                    <span className="mx-2 text-[#babab4]">{">"}</span>
                  )}
                </span>
              ))}
            </nav>
            <div className="flex flex-col items-start justify-center gap-8 md:gap-12">
              <div className="flex flex-col items-start justify-center gap-6 md:gap-8">
                <h2 className="font-bricolage text-3xl font-bold leading-tight text-[#292907] md:text-5xl md:leading-[48px]">
                  {course?.title || "Mariology (ነገረ ማርያም)"}
                </h2>
                <div className="flex flex-col items-start justify-center gap-6 md:gap-8">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {courseStats.map((stat) => (
                      <p key={stat} className="font-sans text-sm text-[#292907]">
                        {stat}
                      </p>
                    ))}
                  </div>
                  <div className="flex w-full max-w-[495px] flex-col items-start justify-center gap-2.5">
                    <p className="font-sans text-lg leading-[18px] text-[#292907]">
                      A course by{" "}
                      <span className="text-xl font-bold leading-7">
                        {course?.teacherName || "Betremaryam abebaw"}
                      </span>
                    </p>
                    <p className="font-sans text-base text-[#292907] md:text-lg">
                      {course?.description || "Gain a deeper understanding of the Holy Virgin Mary, her role in God's salvation plan, and her significance in Orthodox faith, worship, and tradition"}
                    </p>
                  </div>
                </div>
                {/* <p className="font-bricolage text-[28px] font-bold leading-10 text-[#292907] md:text-[32px]">
                  $ 700 Birr
                </p> */}
              </div>
              <Button
                onClick={handleEnroll}
                className="h-14 w-full rounded-[40px] bg-[#292907] font-sans text-sm font-medium tracking-wide text-white transition-opacity hover:bg-[#292907]/90"
              >
                GET ACCESS TO THIS COURSE
              </Button>
            </div>
          </article>
        </div>
      </section>

      {/* Course Detail Content */}
      <section className="w-full bg-white py-16">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-10 px-4 md:px-6 lg:flex-row lg:gap-[140px]">
          {/* Main Content (Left) */}
          <main className="flex w-full max-w-[800px] flex-col gap-10">
            {/* Overview */}
            <section className="flex flex-col gap-4">
              <h2 className="font-bricolage text-2xl font-bold text-[#292907]">
                Course Overview
              </h2>
              <p className="font-sans text-base text-[#575757] md:text-lg">
                {course?.description || "This curriculum provides a comprehensive guided exploration structured according to ecclesiastical tradition, scriptural patristics, and practical theological applications."}
              </p>
            </section>

            {/* Modules */}
            <section className="flex flex-col gap-6">
              <h2 className="font-bricolage text-2xl font-semibold text-[#292907]">
                Course Module
              </h2>
              <Accordion
                value={openModule}
                onValueChange={(val) => setOpenModule(val as string[])}
                className="flex w-full flex-col gap-3"
              >
                {modules.map((module) => {
                  const isOpen = openModule.includes(module.id);
                  return (
                    <AccordionItem
                      key={module.id}
                      value={module.id}
                      className={`overflow-hidden rounded-2xl border transition-colors ${isOpen
                        ? "border-2 border-[#e7e6e6] bg-[#f4f4f4]"
                        : "border border-[#babab4] bg-white"
                        }`}
                    >
                      <AccordionTrigger className="px-6 py-5 hover:no-underline">
                        <span className="text-left font-sans text-lg font-medium text-[#292907]">
                          {module.title}
                        </span>
                      </AccordionTrigger>
                      {module.details && (
                        <AccordionContent className="px-6 pb-5 pt-0">
                          <ul className="space-y-2 font-sans text-base text-[#1d1d1d]">
                            {module.details.map((detail) => (
                              <li key={detail}>• {detail}</li>
                            ))}
                          </ul>
                        </AccordionContent>
                      )}
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </section>

            {/* Review */}
            <section className="flex flex-col gap-6">
              <h2 className="font-italic text-2xl font-semibold text-[#292907]">
                Student Review of This Course
              </h2>
              <Card className="w-full rounded-2xl border border-[#babab4] bg-white shadow-none">
                <CardContent className="flex flex-col gap-8 p-6">
                  <p className="font-sans text-base text-[#292907] md:text-lg">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-[40px] bg-[#e9e9e9] text-xl font-bold text-[#babab4]">
                      DT
                    </div>
                    <div className="flex flex-col">
                      <div className="font-sans text-xl font-medium text-[#292907]">
                        {review.name}
                      </div>
                      <div className="font-sans text-lg text-[#575757]">
                        {review.role}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </main>

          {/* Sidebar (Right) */}
          <aside className="w-full max-w-[340px]">
            <Card className="w-full overflow-hidden rounded-2xl border border-[#babab4] bg-[#faf8f2] shadow-none">
              <CardContent className="flex flex-col gap-8 p-6">
                <section className="flex flex-col gap-6">
                  <h3 className="font-bricolage text-xl font-bold text-[#292907]">
                    Course Information
                  </h3>
                  <div className="flex flex-col gap-4">
                    {courseInformation.map((
                      { label, value, icon }
                    ) => (

                      <div
                        key={label}
                        className="flex items-center justify-between border-b border-dashed border-[#babab4] pb-2"
                      >
                        <Image src={icon} alt={label} width={24} height={24} className="flex flex-col" />
                        <span className="font-sans text-base text-[#575757]">
                          {label}
                        </span>
                        <span className="font-sans text-base font-medium text-[#292907] ">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
                <Button
                  variant="outline"
                  onClick={handleEnroll}
                  className="h-14 w-full rounded-[40px] border-[#292907] bg-transparent font-sans text-sm font-semibold tracking-wide text-[#292907] transition-colors hover:bg-[#292907] hover:text-white"
                >
                  ENROLL NOW
                </Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>

      {/* Related Courses */}
      <section className="w-full bg-[#faf8f2] py-16 lg:py-24">
        <div className="mx-auto flex w-full max-w-[1283px] flex-col gap-10 px-4 sm:px-6 lg:px-8">
          <h2 className="font-bricolage text-3xl font-bold text-[#292907] md:text-[40px]">
            Related courses
          </h2>
          <div className="grid w-full gap-8 md:grid-cols-2 xl:grid-cols-3">
            {relatedCourses.map((course, index) => (
              <Card
                key={`related-${index}`}
                className="overflow-hidden rounded-2xl border-0 bg-white pt-1.5 shadow-none transition-shadow duration-300 hover:shadow-md"
              >
                <CardContent className="flex flex-col items-center gap-4 px-0 pb-6">
                  <div className="relative h-[302px] w-[calc(100%-16px)] self-center overflow-hidden rounded-2xl">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                  </div>
                  <div className="flex w-full flex-col gap-6">
                    <div className="flex w-full flex-col gap-4">
                      <div className="flex w-full flex-wrap items-center justify-between gap-y-2 px-6">
                        <span className="flex items-center gap-1.5 font-manrope text-sm font-medium text-[#292907]">
                          <Image src="/icons/clock.svg" alt="Clock" width={16} height={16} />
                          {course.duration}
                        </span>
                        <span className="flex items-center gap-1.5 font-manrope text-sm font-medium text-[#292907]">
                          <Image src="/icons/play-circle.svg" alt="Play" width={16} height={16} />
                          {course.lessons}
                        </span>
                        <span className="flex items-center font-manrope text-xs font-bold text-[#30402C] bg-[#EFF2E5] px-2 py-0.5 rounded-full">
                          Church Curriculum
                        </span>
                      </div>
                      <div className="flex w-full flex-col gap-3">
                        <div className="flex w-full items-center border-b border-dashed border-[#e7e6e6] px-6 pb-2.5">
                          <span className="font-bricolage text-2xl font-normal leading-8 text-[#292907]">
                            {course.title}
                          </span>
                        </div>
                        <div className="flex w-full items-center border-b border-dashed border-[#e7e6e6] px-6 pb-2.5">
                          <span className="font-bricolage text-2xl font-bold leading-8 text-[#292907]">
                            {course.price}
                          </span>
                        </div>
                        <div className="px-4">
                          <Button
                            variant="outline"
                            onClick={() => router.push("/courses/1")}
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
            ))}
          </div>
        </div>
      </section>

      <Footer />

      {/* Back to top button */}
      <button
        aria-label="Back to top"
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-solid border-[#babab4] bg-[#faf8f2] p-3 shadow-md transition-all duration-300 hover:bg-[#f0ede4] hover:shadow-lg ${showBackToTop
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
          }`}
      >
        <ArrowUp className="h-6 w-6 text-[#292907]" />
      </button>
    </main>
  );
}
