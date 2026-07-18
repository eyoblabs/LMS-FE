"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/stores/authStore";
import { usePathname, useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { fetchCurrentUser, user, isLoading, isAuthenticated } = useAuthStore();
  const [initialLoad, setInitialLoad] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const initAuth = async () => {
      // Only fetch if we don't have a user yet
      if (!user && !isAuthenticated) {
        await fetchCurrentUser();
      }
      setInitialLoad(false);
    };
    initAuth();
  }, [fetchCurrentUser, user, isAuthenticated]);

  useEffect(() => {
    if (initialLoad || isLoading) return;

    // We only enforce onboarding redirects for authenticated users
    if (isAuthenticated && user) {
      const isAuthRoute = ['/login', '/signup', '/forgot-password'].some(route => pathname.startsWith(route));
      const isOnboardingRoute = pathname === '/onboarding';

      if (!user.isOnboardingComplete && !isOnboardingRoute) {
        // If they haven't finished onboarding and try to go anywhere else, force them to onboarding
        router.replace('/onboarding');
      } else if (user.isOnboardingComplete && isOnboardingRoute) {
        // If they HAVE finished onboarding and try to go to onboarding, force them to dashboard
        router.replace('/dashboard');
      } else if (user.isOnboardingComplete && isAuthRoute) {
        // If they go to login/signup while authenticated and onboarded
        router.replace('/dashboard');
      }
    }
  }, [isAuthenticated, user, pathname, router, initialLoad, isLoading]);

  // If we are checking the user's initial auth state, we could show a global spinner,
  // but to avoid blocking public pages, we just render children unless we're actively redirecting.
  // The middleware.ts handles actual protected route blocking, this provider just handles
  // state hydration and onboarding logic.
  
  return <>{children}</>;
}
