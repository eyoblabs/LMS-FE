"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { getHomePathForRole } from "@/lib/auth/roleRouting";
import { StudentDashboardSkeleton } from "@/components/dashboard/student";

export default function StudentPage() {
  const { user, isLoading } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    router.replace(getHomePathForRole(user.role));
  }, [user, isLoading, router]);

  return <StudentDashboardSkeleton />;
}
