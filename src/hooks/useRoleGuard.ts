"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { isDevAuthSkipped } from "@/lib/auth/devSkipAuth";
import { getHomePathForRole, type AppRole } from "@/lib/auth/roleRouting";

export interface RoleGuardState {
  /** True once hydration + the auth profile fetch have settled. */
  ready: boolean;
  /** True when the signed-in role is permitted on this route. */
  allowed: boolean;
}

/**
 * Hydration-safe role gate for protected pages.
 *
 * - While the auth store is still hydrating, or the initial profile fetch has
 *   not resolved, it reports `ready: false` so the page can show a spinner
 *   instead of flashing content.
 * - An unauthenticated user is sent to `/login?next=<current path>`.
 * - An authenticated user whose role is not in `allowedRoles` is bounced to
 *   their own portal (students never render the teacher dashboard and vice
 *   versa). A missing role is routed to `/onboarding` where it gets assigned.
 */
export function useRoleGuard(allowedRoles: readonly AppRole[]): RoleGuardState {
  const skipAuth = isDevAuthSkipped();
  const { user, isLoading, initialized } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  // Hydration guard: false during SSR/first client render, true after mount.
  // Uses useSyncExternalStore so no setState-in-effect is needed.
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const role = (user?.role as string | undefined)?.toLowerCase() as AppRole | undefined;
  const normalizedAllowed = allowedRoles.map((r) => r.toLowerCase());
  const isAllowed = !!role && normalizedAllowed.includes(role ?? "");
  const allowedStr = allowedRoles.join(",");

  useEffect(() => {
    if (skipAuth) return;

    // Wait for hydration AND the first profile fetch so an authenticated user
    // is never mistaken for logged-out mid-flight.
    if (!hydrated || !initialized || isLoading) return;

    if (!user) {
      const loginUrl = `/login?next=${encodeURIComponent(pathname)}`;
      router.replace(loginUrl);
      return;
    }

    if (!role) {
      router.replace("/onboarding");
      return;
    }

    if (!isAllowed) {
      const home = getHomePathForRole(role);
      if (!pathname.startsWith(home)) {
        router.replace(home);
      }
    }
  }, [skipAuth, hydrated, initialized, isLoading, user, role, isAllowed, pathname, router, allowedStr]);

  if (skipAuth) {
    return { ready: true, allowed: true };
  }

  const ready = hydrated && initialized && !isLoading;
  const allowed = ready && !!user && isAllowed;

  return { ready, allowed };
}
