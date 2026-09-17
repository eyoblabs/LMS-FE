"use client";

import React, { useEffect } from "react";
import { useStudentProgressStore } from "@/stores/student/useStudentProgressStore";
import { ProgressHeader } from "@/components/dashboard/student/progress/ProgressHeader";
import { ProgressList } from "@/components/dashboard/student/progress/ProgressList";

export default function StudentProgressPage() {
  const { courseProgressList, fetchCourseProgress } = useStudentProgressStore();

  useEffect(() => {
    fetchCourseProgress();
  }, [fetchCourseProgress]);

  return (
    <div className="space-y-6 pb-16">
      <ProgressHeader />
      <ProgressList items={courseProgressList} />
    </div>
  );
}
