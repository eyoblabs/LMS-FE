"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuthStore } from "@/stores/authStore";
import { useCourseStore } from "@/stores/useCourseStore";
import { ArrowUp } from "lucide-react";
import { toast } from "sonner";
import { useRouter, useParams, notFound } from "next/navigation";
import { CourseHero } from "@/components/courses/detail/CourseHero";
import { CourseLessonsAccordion } from "@/components/courses/detail/CourseLessonsAccordion";
import { CourseSidebar } from "@/components/courses/detail/CourseSidebar";
import { RelatedCoursesSection } from "@/components/courses/detail/RelatedCoursesSection";
import { CourseDetailSkeleton } from "@/components/courses/detail/CourseDetailSkeleton";
import { CourseReviewsSection } from "@/components/reviews/CourseReviewsSection";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default function CourseDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const rawId = typeof params?.id === "string" ? params.id : "";

  if (!rawId || !UUID_REGEX.test(rawId)) notFound();

  const { isAuthenticated } = useAuthStore();
  const {
    currentCourse,
    isDetailLoading,
    detailError,
    relatedCourses,
    isEnrolling,
    enrolledCourseIds,
    fetchCourseDetail,
    fetchRelatedCourses,
    fetchEnrolledCourses,
    enrollInCourse,
    initiatePayment,
  } = useCourseStore();

  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    fetchCourseDetail(rawId);
    fetchRelatedCourses(rawId);
    if (isAuthenticated) {
      fetchEnrolledCourses();
    }
  }, [rawId, fetchCourseDetail, fetchRelatedCourses, fetchEnrolledCourses, isAuthenticated]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      router.push(`/login?redirect=/courses/${rawId}`);
      return;
    }
    if (!currentCourse) return;

    if (currentCourse.isEnrolled || enrolledCourseIds.includes(currentCourse.id)) {
      router.push("/dashboard");
      return;
    }

    const isFree = currentCourse.isFree || Number(currentCourse.price) === 0;
    if (isFree) {
      const res = await enrollInCourse(currentCourse.id);
      if (res.success) {
        toast.success("Enrolled successfully!", {
          description: "Welcome to the course. Opening your dashboard...",
        });
        router.push("/dashboard");
      } else {
        toast.error("Enrollment failed", { description: res.error || "Please try again later." });
      }
      return;
    }

    const payRes = await initiatePayment({
      courseId: currentCourse.id,
      amount: currentCourse.price || 0,
      provider: "chapa",
      currency: currentCourse.currency || "ETB",
    });

    if (payRes.success && payRes.checkoutUrl) {
      toast.loading("Redirecting to secure Chapa checkout...", { duration: 2500 });
      window.location.href = payRes.checkoutUrl;
    } else {
      toast.error("Payment initiation failed", {
        description: payRes.error || "Could not connect to payment gateway. Please try again.",
      });
    }
  };

  if (!isDetailLoading && detailError) notFound();

  return (
    <main className="relative w-full overflow-x-hidden bg-white dark:bg-[#14180f]">
      <Navbar />

      {isDetailLoading || !currentCourse ? (
        <CourseDetailSkeleton />
      ) : (
        <>
          <CourseHero course={currentCourse} onEnroll={handleEnroll} isEnrolling={isEnrolling} />

          <section className="w-full bg-white py-16 dark:bg-[#14180f]">
            <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-10 px-4 md:px-6 lg:flex-row lg:gap-[140px]">
              <main className="flex w-full max-w-[800px] flex-col gap-10">
                <section className="flex flex-col gap-4">
                  <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">Course Overview</h2>
                  <p className="font-sans text-base text-[#575757] md:text-lg dark:text-[#c9ccbb]">
                    {currentCourse.description ||
                      "This curriculum provides a guided exploration structured according to ecclesiastical tradition."}
                  </p>
                </section>

                <section className="flex flex-col gap-6">
                  <h2 className="font-bricolage text-2xl font-semibold text-[#292907] dark:text-[#ece9dd]">Course Modules & Lessons</h2>
                  <CourseLessonsAccordion lessons={currentCourse.lessons} />
                </section>

                <CourseReviewsSection
                  courseId={currentCourse.id}
                  isEnrolled={Boolean(currentCourse.isEnrolled || enrolledCourseIds.includes(currentCourse.id))}
                />
              </main>

              <CourseSidebar course={currentCourse} onEnroll={handleEnroll} isEnrolling={isEnrolling} />
            </div>
          </section>

          <RelatedCoursesSection courses={relatedCourses} />
        </>
      )}

      <Footer />

      <button
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-8 right-8 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-solid border-[#babab4] bg-[#faf8f2] p-3 shadow-md transition-all duration-300 hover:bg-[#f0ede4] hover:shadow-lg dark:border-[#2a3624] dark:bg-[#1e2318] dark:hover:bg-[#252c1e] ${
          showBackToTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="h-6 w-6 text-[#292907] dark:text-[#ece9dd]" />
      </button>
    </main>
  );
}
