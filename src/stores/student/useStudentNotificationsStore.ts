import { create } from "zustand";
import axiosInstance from "@/lib/axios";

interface StudentNotificationsState {
  unreadCount: number;
  fetchUnreadCount: () => Promise<void>;
  setUnreadCount: (count: number) => void;
  decrementUnread: () => void;
}

export const useStudentNotificationsStore = create<StudentNotificationsState>((set) => ({
  unreadCount: 0,

  fetchUnreadCount: async () => {
    try {
      const res = await axiosInstance.get<{ count?: number }>("/api/student/notifications/unread-count");
      set({ unreadCount: typeof res.data?.count === "number" ? res.data.count : 0 });
    } catch {
      set({ unreadCount: 0 });
    }
  },

  setUnreadCount: (count) => set({ unreadCount: Math.max(0, count) }),

  decrementUnread: () => set((state) => ({ unreadCount: Math.max(0, state.unreadCount - 1) })),
}));
