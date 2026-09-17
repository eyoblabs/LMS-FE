"use client";

import React, { useEffect } from "react";
import { useStudentAssignmentsStore } from "@/stores/student/useStudentAssignmentsStore";
import { AssignmentsHeader } from "@/components/dashboard/student/assignments/AssignmentsHeader";
import { AssignmentsList } from "@/components/dashboard/student/assignments/AssignmentsList";

export default function StudentAssignmentsPage() {
  const { assignments, fetchAssignments } = useStudentAssignmentsStore();

  useEffect(() => {
    fetchAssignments();
  }, [fetchAssignments]);

  return (
    <div className="space-y-6 pb-12">
      <AssignmentsHeader />
      <AssignmentsList assignments={assignments} />
    </div>
  );
}
