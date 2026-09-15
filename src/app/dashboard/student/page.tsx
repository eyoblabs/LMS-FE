"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { getHomePathForRole } from "@/lib/auth/roleRouting";
import { isDevAuthSkipped } from "@/lib/auth/devSkipAuth";
import BrandSplash from "@/components/ui/brand-splash";

export default function StudentPage() {
  const { user, isLoading } = useAuthStore();
  const router = useRouter();
  const skipAuth = isDevAuthSkipped();

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      if (!skipAuth) router.replace("/login");
      return;
    }
    router.replace(getHomePathForRole(user.role));
  }, [user, isLoading, router, skipAuth]);

  return <BrandSplash className="h-screen" />;
}
