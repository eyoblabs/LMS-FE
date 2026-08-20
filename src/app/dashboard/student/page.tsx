"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { getHomePathForRole } from "@/lib/auth/roleRouting";
import BrandSplash from "@/components/ui/brand-splash";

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

  return <BrandSplash className="h-screen" />;
}
