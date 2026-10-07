"use client";

import React, { useEffect } from "react";
import { useStudentProgressStore } from "@/stores/student/useStudentProgressStore";
import { ProgressHeader } from "@/components/dashboard/student/progress/ProgressHeader";
import { ProgressList } from "@/components/dashboard/student/progress/ProgressList";
import { ProgressSkeleton } from "@/components/dashboard/student/progress/ProgressSkeleton";

export default function StudentProgressPage() {
  const { courseProgressList, isLoading, fetchCourseProgress } = useStudentProgressStore();

  useEffect(() => {
    fetchCourseProgress();
  }, [fetchCourseProgress]);

  if (isLoading && courseProgressList.length === 0) {
    return <ProgressSkeleton />;
  }

  return (
    <div className="space-y-6 pb-16">
      <ProgressHeader />
      <ProgressList items={courseProgressList} />
    </div>
  );
}
