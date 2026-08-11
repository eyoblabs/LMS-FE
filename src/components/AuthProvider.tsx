"use client";

import { useEffect, useState, useRef } from "react";
import { useAuthStore } from "@/stores/authStore";
import { usePathname, useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";

export function AuthProvider({ children }: { children: React.ReactNode }) {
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
      const isTeacherRoute = pathname.startsWith('/dashboard/teacher') || pathname.startsWith('/teacher');

      // Don't redirect if we just redirected to avoid redirect loops
      if (lastRedirectRef.current === pathname) {
        console.log('[AuthProvider] Skipping redirect to avoid loop, current pathname:', pathname);
        return;
      }

      if (!user.isOnboardingComplete && !isOnboardingRoute && !isAuthRoute) {
        // If they haven't finished onboarding and try to go anywhere else, force them to onboarding
        console.log('[AuthProvider] Redirecting to onboarding - user not onboarded, current pathname:', pathname);
        lastRedirectRef.current = '/onboarding';
        router.replace('/onboarding');
      } else if (user.isOnboardingComplete && isOnboardingRoute) {
        // If they HAVE finished onboarding and try to go to onboarding, send to correct portal
        const dest = user.role === 'teacher' ? '/dashboard/teacher' : (user.role === 'admin' ? '/dashboard/admin' : '/dashboard');
        console.log('[AuthProvider] Redirecting from onboarding to', dest, '- user is onboarded');
        lastRedirectRef.current = dest;
        router.replace(dest);
      } else if (user.isOnboardingComplete && isAuthRoute) {
        // If they go to login/signup while authenticated and onboarded
        const dest = user.role === 'teacher' ? '/dashboard/teacher' : (user.role === 'admin' ? '/dashboard/admin' : '/dashboard');
        console.log('[AuthProvider] Redirecting from auth route to', dest, '- user is authenticated and onboarded');
        lastRedirectRef.current = dest;
        router.replace(dest);
      }
    }
  }, [isAuthenticated, user, pathname, router, initialLoad, isLoading]);

  // If we are checking the user's initial auth state, we could show a global spinner,
  // but to avoid blocking public pages, we just render children unless we're actively redirecting.
  // The middleware.ts handles actual protected route blocking, this provider just handles
  // state hydration and onboarding logic.
  
  return <>{children}</>;
}
