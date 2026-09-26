import { create } from "zustand";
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

  setChannelFilter: (channel: NotificationChannel | "ALL") => void;
  setSearch: (search: string) => void;
  setSelectedNotification: (n: NotificationRecord | null) => void;
  setDrawerOpen: (open: boolean) => void;

  fetchNotifications: () => Promise<void>;
  fetchCampaigns: () => Promise<void>;
  fetchSms: () => Promise<void>;
  fetchPush: () => Promise<void>;
  sendBroadcast: (title: string, body: string, channel: NotificationChannel, userEmail?: string) => Promise<void>;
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

  setChannelFilter: (channelFilter) => set({ channelFilter }),
  setSearch: (search) => set({ search }),
  setSelectedNotification: (selectedNotification) => set({ selectedNotification }),
  setDrawerOpen: (isDrawerOpen) => set({ isDrawerOpen }),

  fetchNotifications: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/admin/notifications");
      const json = await res.json();
      if (json.success) set({ notifications: json.data.items, stats: json.data.stats });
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

  sendBroadcast: async (title, body, channel, userEmail) => {
    try {
      const res = await fetch("/api/admin/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body, channel, userEmail }),
      });
      const json = await res.json();
      if (json.success) get().fetchNotifications();
    } catch (err) {
      console.error("Failed to send broadcast:", err);
    }
  },
}));
