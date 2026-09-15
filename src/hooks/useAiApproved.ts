"use client";

import { useAuthStore } from "@/stores/authStore";

/**
 * Whether the current user may use advanced AI features (documents,
 * blueprints, live co-pilot, manuscript analysis, TTS).
 *
 * Plain AI chat is intentionally not gated: it stays available to all
 * teachers. Admins always pass; teachers must have been approved by an
 * admin (`is_ai_approved` on the profile).
 */
export function useAiApproved(): boolean {
  const { user } = useAuthStore();
  if (!user) return false;
  if (user.role === "admin") return true;
  return user.role === "teacher" && (user.isAiApproved ?? false);
}