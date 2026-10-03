"use client";

import { useEffect } from "react";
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

  useEffect(() => {
    if (id) {
      fetchProgramDetail(id);
    }
  }, [id, fetchProgramDetail]);

  const handleEnroll = () => {
    if (!isAuthenticated) {
      router.push(`/login?redirect=/programs/${id}`);
      return;
    }
    toast.success("Enrollment requested!", {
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
          <ProgramDetailHero program={currentProgram} onEnroll={handleEnroll} />

          <section className="mx-auto w-full max-w-[1290px] px-4 py-14 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <ProgramCurriculum program={currentProgram} />
              </div>
              <div className="lg:col-span-4">
                <ProgramInfoSidebar info={currentProgram.info} onEnroll={handleEnroll} />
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
