import { StudentDashboardSkeleton } from "@/components/dashboard/student";

/** Shimmer shown while the student dashboard route loads. */
export default function Loading() {
  return <StudentDashboardSkeleton />;
}