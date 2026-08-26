import { TeacherDashboardSkeleton } from "@/components/dashboard/teacher/TeacherDashboardSkeleton";

/** Instant shimmer shown while the teacher dashboard route loads. */
export default function Loading() {
  return <TeacherDashboardSkeleton />;
}
