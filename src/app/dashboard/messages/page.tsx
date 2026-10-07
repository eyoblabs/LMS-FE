"use client";

import React, { Suspense } from "react";
import { StudentMessagingView } from "@/components/dashboard/student/messaging/StudentMessagingView";
import { StudentDashboardSkeleton } from "@/components/dashboard/student/StudentDashboardSkeleton";
import { useRoleGuard } from "@/hooks/useRoleGuard";

export default function StudentMessagesPage() {
  const { ready, allowed } = useRoleGuard(["student", "committee", "admission", "gemgami"]);

  if (!ready || !allowed) {
    return <StudentDashboardSkeleton />;
  }

  return (
    <Suspense fallback={<StudentDashboardSkeleton />}>
      <StudentMessagingView />
    </Suspense>
  );
}
