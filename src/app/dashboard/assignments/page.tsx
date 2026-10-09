"use client";

import React, { useEffect } from "react";
import { useStudentAssignmentsStore } from "@/stores/student/useStudentAssignmentsStore";
import { AssignmentsHeader } from "@/components/dashboard/student/assignments/AssignmentsHeader";
import { AssignmentsList } from "@/components/dashboard/student/assignments/AssignmentsList";
import { AssignmentsSkeleton } from "@/components/dashboard/student/assignments/AssignmentsSkeleton";
import { AssignmentLoadError } from "@/components/dashboard/student/assignments/AssignmentLoadError";

export default function StudentAssignmentsPage() {
  const { assignments, isLoading, error, fetchAssignments } = useStudentAssignmentsStore();

  useEffect(() => {
    fetchAssignments();
  }, [fetchAssignments]);

  if (isLoading && assignments.length === 0) {
    return <AssignmentsSkeleton />;
  }

  return (
    <div className="space-y-6 pb-12">
      <AssignmentsHeader />
      {error ? (
        <AssignmentLoadError onRetry={fetchAssignments} />
      ) : (
        <AssignmentsList assignments={assignments} />
      )}
    </div>
  );
}
