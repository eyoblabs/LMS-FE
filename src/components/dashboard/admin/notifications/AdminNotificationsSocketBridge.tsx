"use client";

import { toast } from "sonner";
import { useNotificationsSocket, type RealtimeNotification } from "@/hooks/useNotificationsSocket";
import { useAdminNotificationsStore } from "@/stores/admin/useAdminNotificationsStore";
import { playNotificationDing } from "@/lib/sound";

/**
 * Invisible bridge that keeps a single live notification socket open for
 * the entire admin portal. Mounted once in AdminPortalShell — it feeds the
 * store so the topbar bell, sidebar badge, and notifications views update
 * in real-time, displays a Sonner toast per incoming notification, and
 * plays a subtle chime.
 */
export function AdminNotificationsSocketBridge() {
  const receiveNotification = useAdminNotificationsStore((s) => s.receiveNotification);
  const setUnreadCount = useAdminNotificationsStore((s) => s.setUnreadCount);

  const handleNotification = (notification: RealtimeNotification) => {
    receiveNotification(notification);

    if (!notification.isRead) {
      toast(notification.title, {
        description: notification.body,
      });
      playNotificationDing();
    }
  };

  useNotificationsSocket({
    enabled: true,
    onNotification: handleNotification,
    onUnreadCount: setUnreadCount,
  });

  return null;
}
