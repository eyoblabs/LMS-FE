"use client";

import { create } from "zustand";
import axiosInstance from "@/lib/axios";
import { RealtimeNotification } from "@/hooks/useNotificationsSocket";
import { useGemgamiUIStore } from "./useGemgamiUIStore";

export interface GemgamiNotificationItem {
  id: string;
  title: string;
  message: string;
  type: string;
  timestamp: string;
  isRead: boolean;
}

interface GemgamiNotificationsState {
  notifications: GemgamiNotificationItem[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;
  fetchNotifications: () => Promise<void>;
  fetchUnreadCount: () => Promise<void>;
  markNotificationRead: (id: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  receiveNotification: (notif: RealtimeNotification) => void;
  setUnreadCount: (count: number) => void;
}

export const useGemgamiNotificationsStore = create<GemgamiNotificationsState>((set) => ({
  notifications: [],
  unreadCount: 0,
  isLoading: false,
  error: null,

  fetchNotifications: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await axiosInstance.get<{ results: GemgamiNotificationItem[]; total: number }>(
        "/api/gemgami/notifications"
      );
      const items = res.data?.results ?? [];
      const unread = items.filter((n) => !n.isRead).length;
      set({ notifications: items, unreadCount: unread, isLoading: false });
      useGemgamiUIStore.getState().setNotificationsBadge(unread);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to load notifications";
      set({ error: msg, isLoading: false });
    }
  },

  fetchUnreadCount: async () => {
    try {
      const res = await axiosInstance.get<{ count: number }>(
        "/api/gemgami/notifications/unread-count"
      );
      const count = Number(res.data?.count ?? 0);
      set({ unreadCount: count });
      useGemgamiUIStore.getState().setNotificationsBadge(count);
    } catch {
      // Non-blocking fallback
    }
  },

  markNotificationRead: async (id: string) => {
    try {
      await axiosInstance.post(`/api/gemgami/notifications/${id}/read`);
      set((state) => {
        const next = state.notifications.map((n) =>
          n.id === id ? { ...n, isRead: true } : n
        );
        const nextUnread = Math.max(0, state.unreadCount - 1);
        useGemgamiUIStore.getState().setNotificationsBadge(nextUnread);
        return { notifications: next, unreadCount: nextUnread };
      });
    } catch {
      // Non-blocking error
    }
  },

  markAllNotificationsRead: async () => {
    try {
      await axiosInstance.post("/api/gemgami/notifications/read-all");
      set((state) => {
        const next = state.notifications.map((n) => ({ ...n, isRead: true }));
        useGemgamiUIStore.getState().setNotificationsBadge(0);
        return { notifications: next, unreadCount: 0 };
      });
    } catch {
      // Non-blocking error
    }
  },

  receiveNotification: (notif: RealtimeNotification) => {
    const item: GemgamiNotificationItem = {
      id: notif.id,
      title: notif.title,
      message: notif.body,
      type: notif.type || "review",
      timestamp: notif.createdAt || new Date().toISOString(),
      isRead: Boolean(notif.isRead),
    };

    set((state) => {
      // Deduplicate by ID
      if (state.notifications.some((n) => n.id === item.id)) {
        return state;
      }
      const nextList = [item, ...state.notifications];
      const nextUnread = state.unreadCount + (item.isRead ? 0 : 1);
      useGemgamiUIStore.getState().setNotificationsBadge(nextUnread);
      return { notifications: nextList, unreadCount: nextUnread };
    });
  },

  setUnreadCount: (count: number) => {
    const safe = Math.max(0, count);
    set({ unreadCount: safe });
    useGemgamiUIStore.getState().setNotificationsBadge(safe);
  },
}));
