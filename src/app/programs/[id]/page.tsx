"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BeginJourney } from "@/components/BeginJourney";
import { ProgramDetailHero } from "@/components/programs/detail/ProgramDetailHero";
import { ProgramCurriculum } from "@/components/programs/detail/ProgramCurriculum";
import { ProgramInfoSidebar } from "@/components/programs/detail/ProgramInfoSidebar";
import { useProgramStore } from "@/stores/useProgramStore";
import { useAuthStore } from "@/stores/authStore";

export default function ProgramDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "";

  const { isAuthenticated } = useAuthStore();
  const { currentProgram, isDetailLoading, fetchProgramDetail } = useProgramStore();
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [isEnrolling, setIsEnrolling] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProgramDetail(id);
    }
  }, [id, fetchProgramDetail]);

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      router.push(`/login?redirect=/programs/${id}`);
      return;
    }
    if (isEnrolled) {
      router.push("/dashboard");
      return;
    }
    setIsEnrolling(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setIsEnrolled(true);
    setIsEnrolling(false);
    toast.success("Enrolled in program successfully!", {
      description: "Opening admissions and cohort details...",
    });
    router.push("/dashboard");
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#faf8f2] dark:bg-[#14180f]">
      <Navbar />

      {isDetailLoading || !currentProgram ? (
        <div className="flex h-96 w-full items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-3 border-[#d9a441] border-t-transparent" />
        </div>
      ) : (
        <>
          <ProgramDetailHero
            program={currentProgram}
            onEnroll={handleEnroll}
            isEnrolled={isEnrolled}
          />

          <section className="mx-auto w-full max-w-[1290px] px-4 py-14 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <ProgramCurriculum program={currentProgram} isEnrolled={isEnrolled} />
              </div>
              <div className="flex justify-center lg:col-span-4 lg:justify-end">
                <ProgramInfoSidebar
                  program={currentProgram}
                  onEnroll={handleEnroll}
                  isEnrolled={isEnrolled}
                  isEnrolling={isEnrolling}
                />
              </div>
            </div>
          </section>
        </>
      )}

      <BeginJourney />
      <Footer />
    </main>
  );
}
