import { create } from "zustand";
import { toast } from "sonner";
import { extractErrorMessage } from "@/lib/utils";
import type { RealtimeNotification } from "@/hooks/useNotificationsSocket";
import {
  NotificationRecord,
  EmailCampaign,
  SmsBroadcast,
  PushBroadcast,
  NotificationStats,
  NotificationChannel,
} from "@/types/admin/notifications";

interface NotificationsState {
  notifications: NotificationRecord[];
  campaigns: EmailCampaign[];
  smsBroadcasts: SmsBroadcast[];
  pushBroadcasts: PushBroadcast[];
  stats: NotificationStats | null;
  isLoading: boolean;
  channelFilter: NotificationChannel | "ALL";
  search: string;
  selectedNotification: NotificationRecord | null;
  isDrawerOpen: boolean;
  unreadCount: number;
  setChannelFilter: (channel: NotificationChannel | "ALL") => void;
  setSearch: (search: string) => void;
  setSelectedNotification: (n: NotificationRecord | null) => void;
  setDrawerOpen: (open: boolean) => void;

  receiveNotification: (notification: RealtimeNotification) => void;
  setUnreadCount: (count: number) => void;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (id: string) => Promise<void>;

  fetchUnreadCount: () => Promise<void>;
  fetchNotifications: () => Promise<void>;
  fetchCampaigns: () => Promise<void>;
  fetchSms: () => Promise<void>;
  fetchPush: () => Promise<void>;
  sendBroadcast: (title: string, body: string, channel: NotificationChannel, audience?: string) => Promise<void>;
}

export const useAdminNotificationsStore = create<NotificationsState>((set, get) => ({
  notifications: [],
  campaigns: [],
  smsBroadcasts: [],
  pushBroadcasts: [],
  stats: null,
  isLoading: false,
  channelFilter: "ALL",
  search: "",
  selectedNotification: null,
  isDrawerOpen: false,
  unreadCount: 0,

  setChannelFilter: (channelFilter) => set({ channelFilter }),
  setSearch: (search) => set({ search }),
  setSelectedNotification: (selectedNotification) => set({ selectedNotification }),
  setDrawerOpen: (isDrawerOpen) => set({ isDrawerOpen }),

  receiveNotification: (notification) => {
    const channelRaw = (notification.channel || "IN_APP").toUpperCase();
    const validChannels: NotificationChannel[] = ["EMAIL", "SMS", "PUSH", "IN_APP"];
    const channel: NotificationChannel = validChannels.includes(channelRaw as NotificationChannel)
      ? (channelRaw as NotificationChannel)
      : "IN_APP";

    const mapped: NotificationRecord = {
      id: notification.id || `notif-${Date.now()}`,
      userEmail: "admin@gubaye.org",
      title: notification.title,
      body: notification.body,
      channel,
      isRead: notification.isRead ?? false,
      createdAt: notification.createdAt || new Date().toISOString(),
    };

    set((state) => {
      if (state.notifications.some((n) => n.id === mapped.id)) {
        return state;
      }
      return {
        notifications: [mapped, ...state.notifications],
        unreadCount: mapped.isRead ? state.unreadCount : state.unreadCount + 1,
        stats: state.stats
          ? {
              ...state.stats,
              totalSent: state.stats.totalSent + 1,
            }
          : state.stats,
      };
    });
  },

  setUnreadCount: (count) => {
    set({ unreadCount: Math.max(0, count) });
  },

  markAsRead: async (id) => {
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      ),
      unreadCount: Math.max(0, state.unreadCount - 1),
    }));

    try {
      await fetch(`/api/admin/notifications/${id}/read`, { method: "POST" });
    } catch (err) {
      console.error("Failed to mark notification as read on server:", err);
    }
  },

  markAllAsRead: async () => {
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
      unreadCount: 0,
    }));

    try {
      await fetch("/api/admin/notifications/read-all", { method: "POST" });
    } catch (err) {
      console.error("Failed to mark all notifications as read on server:", err);
    }
  },

  fetchUnreadCount: async () => {
    try {
      const res = await fetch("/api/admin/notifications/unread-count");
      const json = await res.json();
      if (typeof json.count === "number") {
        set({ unreadCount: json.count });
      }
    } catch (err) {
      console.error("Failed to fetch admin unread notification count:", err);
    }
  },

  fetchNotifications: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/admin/notifications");
      const json = await res.json();
      if (json.success) {
        set({
          notifications: json.data.items,
          stats: json.data.stats,
          ...(typeof json.data.unreadCount === "number" ? { unreadCount: json.data.unreadCount } : {}),
        });
      }
    } catch (err) {
      console.error("Failed to fetch notifications:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchCampaigns: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/admin/notifications/email");
      const json = await res.json();
      if (json.success) set({ campaigns: json.data });
    } catch (err) {
      console.error("Failed to fetch campaigns:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchSms: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/admin/notifications/sms");
      const json = await res.json();
      if (json.success) set({ smsBroadcasts: json.data });
    } catch (err) {
      console.error("Failed to fetch sms:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchPush: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/admin/notifications/push");
      const json = await res.json();
      if (json.success) set({ pushBroadcasts: json.data });
    } catch (err) {
      console.error("Failed to fetch push:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  sendBroadcast: async (title, body, channel, audience) => {
    // Guard: prevent double-sends (e.g. double-click)
    if (get().isLoading) return;

    set({ isLoading: true });
    try {
      // Generate a unique key so retries within 60s don't create duplicate rows
      const idempotencyKey = `${Date.now()}-${Math.random().toString(36).slice(2)}`;

      const res = await fetch("/api/admin/notifications/broadcast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          body,
          channel,
          audience: audience || "everyone",
          idempotency_key: idempotencyKey,
        }),
      });
      const json = await res.json();
      if (json.success) await get().fetchNotifications();
    } catch (err) {
      console.error("Failed to send broadcast:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  deleteNotification: async (id) => {
    const prevState = {
      notifications: get().notifications,
      campaigns: get().campaigns,
      smsBroadcasts: get().smsBroadcasts,
      pushBroadcasts: get().pushBroadcasts,
      unreadCount: get().unreadCount,
    };
    const target = prevState.notifications.find((n) => n.id === id);

    // Optimistic removal from all arrays
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
      campaigns: state.campaigns.filter((c) => c.id !== id),
      smsBroadcasts: state.smsBroadcasts.filter((s) => s.id !== id),
      pushBroadcasts: state.pushBroadcasts.filter((p) => p.id !== id),
      unreadCount: target && !target.isRead ? Math.max(0, state.unreadCount - 1) : state.unreadCount,
    }));

    try {
      const res = await fetch(`/api/admin/notifications/${id}`, { method: "DELETE" });
      if (!res.ok) {
        // Rollback on failure
        set(prevState);
        const payload = await res.json().catch(() => null);
        toast.error(
          extractErrorMessage(
            { response: { status: res.status, data: payload } },
            "Failed to delete notification"
          )
        );
      }
    } catch (err) {
      set(prevState);
      toast.error(extractErrorMessage(err, "Failed to delete notification"));
    }
  },
}));
