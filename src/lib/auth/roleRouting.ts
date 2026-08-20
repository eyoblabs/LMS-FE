/**
 * Single source of truth for role-based routing.
 *
 * Every portal page and redirect helper must resolve roles through these
 * maps so students can never render the teacher portal and vice versa.
 */

export type AppRole = "student" | "teacher" | "admin" | "committee" | "admission";

export const APP_ROLES: readonly AppRole[] = [
  "student",
  "teacher",
  "admin",
  "committee",
  "admission",
];

/** Which dashboard each role is sent to when it needs a home. */
export const ROLE_HOME_PATHS: Record<AppRole, string> = {
  student: "/dashboard",
  teacher: "/dashboard/teacher",
  admin: "/dashboard/admin",
  // Backend roles without a dedicated portal fall back to the student dashboard.
  committee: "/dashboard",
  admission: "/dashboard",
};

/** Roles allowed to render each dashboard path. Anything else bounces. */
export const DASHBOARD_ALLOWED_ROLES: Record<string, readonly AppRole[]> = {
  "/dashboard": ["student", "committee", "admission"],
  "/dashboard/teacher": ["teacher", "admin"],
  "/dashboard/admin": ["admin"],
};

export function getHomePathForRole(role?: string): string {
  if (!role) return "/onboarding";
  return ROLE_HOME_PATHS[role as AppRole] ?? "/dashboard";
}

/** True when `role` is permitted to render `pathname`. */
export function isRoleAllowedForPath(role: string | undefined, pathname: string): boolean {
  if (!role) return false;
  if (pathname.startsWith("/dashboard/teacher")) {
    return ["teacher", "admin"].includes(role as AppRole);
  }
  if (pathname.startsWith("/dashboard/admin")) {
    return role === "admin";
  }
  if (pathname.startsWith("/dashboard")) {
    return ["student", "committee", "admission"].includes(role as AppRole);
  }
  return true;
}
