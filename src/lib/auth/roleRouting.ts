/**
 * Single source of truth for role-based routing.
 *
 * Every portal page and redirect helper must resolve roles through these
 * maps so students can never render the teacher portal and vice versa.
 */

export type AppRole = "student" | "teacher" | "admin" | "committee" | "gemgami" | "admission";

export const APP_ROLES: readonly AppRole[] = [
  "student",
  "teacher",
  "admin",
  "committee",
  "gemgami",
  "admission",
];

/** Which dashboard each role is sent to when it needs a home. */
export const ROLE_HOME_PATHS: Record<AppRole, string> = {
  student: "/dashboard",
  teacher: "/dashboard/teacher",
  admin: "/dashboard/admin",
  committee: "/dashboard/gemgami",
  gemgami: "/dashboard/gemgami",
  admission: "/dashboard",
};

/** Roles allowed to render each dashboard path. Anything else bounces. */
export const DASHBOARD_ALLOWED_ROLES: Record<string, readonly AppRole[]> = {
  "/dashboard": ["student", "admission"],
  "/dashboard/gemgami": ["committee", "gemgami"],
  "/dashboard/teacher": ["teacher"],
  "/dashboard/admin": ["admin"],
};

export function getHomePathForRole(role?: string): string {
  if (!role) return "/onboarding";
  return ROLE_HOME_PATHS[role as AppRole] ?? "/dashboard";
}

/** True when `role` is permitted to render `pathname`. */
export function isRoleAllowedForPath(role: string | undefined, pathname: string): boolean {
  if (!role) return false;
  if (pathname.startsWith("/dashboard/gemgami") || pathname === "/gemgami" || pathname.startsWith("/gemgami/")) {
    return ["committee", "gemgami"].includes(role as AppRole);
  }
  if (pathname.startsWith("/dashboard/teacher") || pathname === "/teacher" || pathname.startsWith("/teacher/")) {
    return role === "teacher";
  }
  if (pathname.startsWith("/dashboard/admin") || pathname === "/admin" || pathname.startsWith("/admin/")) {
    return role === "admin";
  }
  if (pathname.startsWith("/dashboard")) {
    return ["student", "admission"].includes(role as AppRole);
  }
  return true;
}
