"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { useNotificationsSocket, type RealtimeNotification } from "@/hooks/useNotificationsSocket";
import { useGemgamiNotificationsStore } from "@/stores/gemgami/useGemgamiNotificationsStore";
import { playNotificationDing } from "@/lib/sound";

/**
 * Invisible realtime socket bridge for the Gemgami reviewer portal.
 * Mounted once in GemgamiPortalLayout to handle real-time notifications,
 * unread counter updates, subtle chime audio, and toast notifications.
 */
export function GemgamiNotificationsSocketBridge() {
  const receiveNotification = useGemgamiNotificationsStore((s) => s.receiveNotification);
  const setUnreadCount = useGemgamiNotificationsStore((s) => s.setUnreadCount);
  const fetchUnreadCount = useGemgamiNotificationsStore((s) => s.fetchUnreadCount);

  useEffect(() => {
    fetchUnreadCount();
    const interval = setInterval(() => {
      fetchUnreadCount();
    }, 30000);
    return () => clearInterval(interval);
  }, [fetchUnreadCount]);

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
