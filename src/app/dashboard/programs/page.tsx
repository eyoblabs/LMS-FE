"use client";

import React, { useEffect } from "react";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import { ProgramHeader } from "@/components/dashboard/student/programs/ProgramHeader";
import { ProgramHeroBanner } from "@/components/dashboard/student/programs/ProgramHeroBanner";
import { CurriculumProgression } from "@/components/dashboard/student/programs/CurriculumProgression";
import { ProgramAssessmentsCard } from "@/components/dashboard/student/programs/ProgramAssessmentsCard";
import { ProgramTeachersCard } from "@/components/dashboard/student/programs/ProgramTeachersCard";
import { useStudentProgramsStore } from "@/stores/student/useStudentProgramsStore";
import BrandSplash from "@/components/ui/brand-splash";

const STUDENT_ROLES = ["student", "committee", "admission"] as const;

export default function StudentProgramsPage() {
  const { ready, allowed } = useRoleGuard(STUDENT_ROLES);
  const { fetchProgramDetail } = useStudentProgramsStore();

  useEffect(() => {
    if (ready && allowed) {
      fetchProgramDetail();
    }
  }, [ready, allowed, fetchProgramDetail]);

  if (!ready || !allowed) {
    return <BrandSplash className="min-h-[80vh]" />;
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
