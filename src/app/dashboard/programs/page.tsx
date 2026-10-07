"use client";

import React, { useEffect } from "react";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import { ProgramHeader } from "@/components/dashboard/student/programs/ProgramHeader";
import { ProgramHeroBanner } from "@/components/dashboard/student/programs/ProgramHeroBanner";
import { CurriculumProgression } from "@/components/dashboard/student/programs/CurriculumProgression";
import { ProgramAssessmentsCard } from "@/components/dashboard/student/programs/ProgramAssessmentsCard";
import { ProgramTeachersCard } from "@/components/dashboard/student/programs/ProgramTeachersCard";
import { ProgramSkeleton } from "@/components/dashboard/student/programs/ProgramSkeleton";
import { useStudentProgramsStore } from "@/stores/student/useStudentProgramsStore";

const STUDENT_ROLES = ["student", "committee", "admission"] as const;

export default function StudentProgramsPage() {
  const { ready, allowed } = useRoleGuard(STUDENT_ROLES);
  const { program, isLoading, error, fetchProgramDetail } = useStudentProgramsStore();

  useEffect(() => {
    if (ready && allowed) {
      fetchProgramDetail();
    }
  }, [ready, allowed, fetchProgramDetail]);

  if (!ready || !allowed || (isLoading && !program)) {
    return <ProgramSkeleton />;
  }

  if (error && !program) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] p-8 text-center">
        <p className="text-sm font-semibold text-red-600 dark:text-red-400">{error}</p>
        <button
          onClick={() => fetchProgramDetail()}
          className="mt-4 px-5 py-2 text-xs font-bold rounded-full bg-[#30402C] text-white hover:bg-[#40572D] dark:bg-[#d9a441] dark:text-[#14180f] cursor-pointer"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!program) {
    return <ProgramSkeleton />;
  }

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Program Header with Title and Status */}
      <ProgramHeader />

      {/* 2. Forest Green Hero Progress Banner */}
      <ProgramHeroBanner />

      {/* 3. Academic Path / Curriculum Progression */}
      <CurriculumProgression />

      {/* 4. Bottom Split Row: Assessments & Teachers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <ProgramAssessmentsCard />
        <ProgramTeachersCard />
      </div>
    </div>
  );
}
