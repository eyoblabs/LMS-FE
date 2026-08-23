"use client";

import { toast } from "sonner";
import { useNotificationsSocket, type RealtimeNotification } from "@/hooks/useNotificationsSocket";
import { useTeacherSettingsStore } from "@/stores/teacher";

/**
 * Invisible bridge that keeps a single live notification socket open for
 * the whole teacher portal. Mount once (teacher layout) — it feeds the
 * store so the sidebar badge and notifications view update instantly,
 * and raises a toast per incoming notification.
 */
export function NotificationsSocketBridge() {
  const receiveNotification = useTeacherSettingsStore((s) => s.receiveNotification);
  const setUnreadCount = useTeacherSettingsStore((s) => s.setUnreadCount);

  const handleNotification = (notification: RealtimeNotification) => {
    receiveNotification(notification);

    if (!notification.isRead) {
      toast(notification.title, {
        description: notification.body,
      });
    }
  };

  useNotificationsSocket({
    enabled: true,
    onNotification: handleNotification,
    onUnreadCount: setUnreadCount,
  });

  return null;
}
