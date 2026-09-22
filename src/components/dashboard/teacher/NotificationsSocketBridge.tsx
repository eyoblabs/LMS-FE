"use client";

import { toast } from "sonner";
import { useNotificationsSocket, type RealtimeNotification } from "@/hooks/useNotificationsSocket";
import { useTeacherSettingsStore, useTeacherMessagingStore } from "@/stores/teacher";

/**
 * Invisible bridge that keeps a single live notification socket open for
 * the whole teacher portal. Mount once (teacher layout) — it feeds the
 * store so the sidebar badge and notifications view update instantly,
 * raises a toast per incoming notification, and surfaces realtime messaging
 * unread counts so the conversation list badge updates live.
 */
export function NotificationsSocketBridge() {
  const receiveNotification = useTeacherSettingsStore((s) => s.receiveNotification);
  const setUnreadCount = useTeacherSettingsStore((s) => s.setUnreadCount);
  const realtimeUnread = useTeacherMessagingStore((s) => s.realtimeUnread);

  const handleNotification = (notification: RealtimeNotification) => {
    receiveNotification(notification);

    if (!notification.isRead) {
      toast(notification.title, {
        description: notification.body,
      });
    }

    if (
      notification.type === "message" ||
      notification.type === "new_message" ||
      notification.channel === "messaging"
    ) {
      void useTeacherMessagingStore.getState().fetchConversations();
    }
  };

  const handleConversationMessage = (data: Record<string, unknown>) => {
    const conversationId = data.conversation as string;
    const message = (data.message ?? {}) as Record<string, unknown>;
    if (!conversationId) return;
    realtimeUnread(
      conversationId,
      (data.unreadCount as number) ?? 1,
      {
        content: (message.content as string) || "",
        messageType: (message.messageType as string) || "text",
        createdAt: (data.createdAt as string) || undefined,
      }
    );
  };

  useNotificationsSocket({
    enabled: true,
    onNotification: handleNotification,
    onUnreadCount: setUnreadCount,
    onConversationMessage: handleConversationMessage,
  });

  return null;
}
