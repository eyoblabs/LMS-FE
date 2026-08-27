"use client";

import { useEffect, useMemo, useState } from "react";
import { useTeacherSettingsStore } from "@/stores/teacher";
import type { TeacherView } from "@/data/data";
import { useI18n } from "@/i18n";

const DISMISSED_KEY = "gubaye-review-banner-dismissed-id";
const REVIEW_KEYWORDS = /review|revis|gemgami|approv|publish/i;

interface CourseReviewBannerProps {
  onSelectView?: (view: TeacherView) => void;
}

/**
 * Portal-wide banner reflecting REAL course-review activity.
 *
 * Source of truth is the teacher's notification stream (`/api/teacher/notifications`
 * hydrated here, kept live by NotificationsSocketBridge's websocket). It surfaces
 * the latest unread review-related notification, so it:
 *  - never renders when there is no pending review activity,
 *  - updates instantly when the review team sends feedback over the socket,
 *  - disappears once the notification is read or the teacher dismisses it
 *    (dismissal persists per-notification across reloads).
 */
export function CourseReviewBanner({ onSelectView }: CourseReviewBannerProps) {
  const { t } = useI18n();
  const notifications = useTeacherSettingsStore((s) => s.notifications);
  const fetchNotifications = useTeacherSettingsStore((s) => s.fetchNotifications);
  const [dismissedId, setDismissedId] = useState<string | null>(null);

  // Hydrate the list once so the banner works even before the
  // notifications view is ever opened. Live updates arrive via the socket.
  useEffect(() => {
    if (notifications.length === 0) {
      void fetchNotifications();
    }
  }, [notifications.length, fetchNotifications]);

  // Restore the persisted dismissal after first paint (SSR-safe).
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        setDismissedId(window.localStorage.getItem(DISMISSED_KEY));
      } catch {
        // storage unavailable — treat as not dismissed
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const reviewNotifications = useMemo(
    () =>
      notifications.filter(
        (n) =>
          !n.isRead &&
          n.id !== dismissedId &&
          (n.type === "submission" || REVIEW_KEYWORDS.test(`${n.title} ${n.description}`))
      ),
    [notifications, dismissedId]
  );

  const latest = reviewNotifications[0];

  if (!latest) return null;

  const moreCount = reviewNotifications.length - 1;

  const dismiss = () => {
    setDismissedId(latest.id);
    try {
      window.localStorage.setItem(DISMISSED_KEY, latest.id);
    } catch {
      // ignore — dismissal still holds for this session
    }
  };

  return (
    <div
      role="status"
      className="flex items-center justify-between m-4 sm:m-6 mb-2 p-3 bg-[#E6EAD7] border border-[#D6DCBF] rounded-xl text-xs"
    >
      <div className="flex items-center gap-3">
        <span className="w-7 h-7 rounded-full bg-[#556B3A] text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
          ↗
        </span>
        <div>
          <b className="text-gray-900 font-bold">{latest.title}</b>
          <p className="text-gray-600 hidden sm:block">
            {latest.description}
            {moreCount > 0 && t("dashboard.moreUpdates", { n: moreCount, s: moreCount > 1 ? "s" : "" })}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="font-bold text-[#40572D] hover:underline cursor-pointer"
          onClick={() => onSelectView?.("courses")}
        >
          {t("courseReviewBanner.viewCourse")}
        </button>
        <button
          type="button"
          aria-label={t("common.dismiss")}
          className="text-gray-500 text-lg hover:text-gray-700 cursor-pointer"
          onClick={dismiss}
        >
          ×
        </button>
      </div>
    </div>
  );
}
