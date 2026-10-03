import { create } from "zustand";
import { devtools } from "zustand/middleware";
import axiosInstance from "@/lib/axios";

export interface StudentNotification {
  id: string;
  type: string;
  title: string;
  body: string;
  isRead?: boolean;
  createdAt?: string;
}

interface StudentNotificationsState {
  notifications: StudentNotification[];
  isLoading: boolean;
  unreadCount: number;
  fetchNotifications: () => Promise<void>;
  fetchUnreadCount: () => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllRead: () => Promise<void>;
  setUnreadCount: (count: number) => void;
  decrementUnread: () => void;
}

export const useStudentNotificationsStore = create<StudentNotificationsState>()(
  devtools((set, get) => ({
    notifications: [],
    isLoading: false,
    unreadCount: 0,

    fetchNotifications: async () => {
      set({ isLoading: true });
      try {
        const res = await axiosInstance.get<StudentNotification[]>("/api/student/notifications");
        const list = Array.isArray(res.data) ? res.data : [];
        set({ notifications: list, isLoading: false });
      } catch {
        set({ notifications: [], isLoading: false });
      }
    },

    fetchUnreadCount: async () => {
      try {
        const res = await axiosInstance.get<{ count?: number }>("/api/student/notifications/unread-count");
        set({ unreadCount: typeof res.data?.count === "number" ? res.data.count : 0 });
      } catch {
        set({ unreadCount: 0 });
      }
    },

    markAsRead: async (id: string) => {
      try {
        await axiosInstance.post(`/api/student/notifications/${id}/read`);
        set((state) => ({
          notifications: state.notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
        }));
        get().fetchUnreadCount();
      } catch (err) {
        console.error("Failed to mark notification as read:", err);
      }
    },

    markAllRead: async () => {
      try {
        await axiosInstance.post("/api/student/notifications/read-all");
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
        }));
        get().fetchUnreadCount();
      } catch (err) {
        console.error("Failed to mark all notifications as read:", err);
      }
    },

    setUnreadCount: (count) => set({ unreadCount: Math.max(0, count) }),

    decrementUnread: () => set((state) => ({ unreadCount: Math.max(0, state.unreadCount - 1) })),
  }))
);
