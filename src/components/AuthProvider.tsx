"use client";

import { useEffect, useState, useRef } from "react";
import { useAuthStore } from "@/stores/authStore";
import { usePathname, useRouter } from "next/navigation";
import { getHomePathForRole } from "@/lib/auth/roleRouting";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const { fetchCurrentUser, user, isLoading, isAuthenticated } = useAuthStore();
  const [initialLoad, setInitialLoad] = useState(true);
  const pathname = usePathname();
  const router = useRouter();
  const lastRedirectRef = useRef<string | null>(null);
  const userStateRef = useRef(user);

  useEffect(() => {
    userStateRef.current = user;
  }, [user]);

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

      // Don't redirect if we just redirected to avoid redirect loops
      if (lastRedirectRef.current === pathname) {
        return;
      }

      if (!user.isOnboardingComplete) {
        // If they haven't finished onboarding and try to go anywhere else, force them to onboarding
        if (!isOnboardingRoute && !isAuthRoute) {
          lastRedirectRef.current = '/onboarding';
          router.replace('/onboarding');
        }
      } else {
        const homePath = getHomePathForRole(user.role);
        // If they HAVE finished onboarding and visit onboarding or an auth page, send them to their portal
        if (isOnboardingRoute || isAuthRoute) {
          lastRedirectRef.current = homePath;
          router.replace(homePath);
        }
      }
    }
  }, [isAuthenticated, user, pathname, router, initialLoad, isLoading]);

  // If we are checking the user's initial auth state, we could show a global spinner,
  // but to avoid blocking public pages, we just render children unless we're actively redirecting.
  // The middleware.ts handles actual protected route blocking, this provider just handles
  // state hydration and onboarding logic.

  return <>{children}</>;
}
