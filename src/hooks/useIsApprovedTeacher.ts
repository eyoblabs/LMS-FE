"use client";

import { useAuthStore } from "@/stores/authStore";

/**
 * Whether the current user may access the teacher portal.
 *
 * Admins always pass. Teachers must have been approved by an admin
 * (`is_approved_teacher` on the profile). Unapproved teachers are shown
 * a pending-approval screen instead of the dashboard.
 */
export function useIsApprovedTeacher(): boolean {
  const { user } = useAuthStore();
  if (!user) return false;
  if (user.role === "admin") return true;
  return user.role === "teacher" && (user.isApprovedTeacher ?? false);
}