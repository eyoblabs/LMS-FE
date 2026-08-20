import { create } from 'zustand';
import { teacherApi, TeacherNotification, TeacherSettings } from '@/lib/api/teacherApi';

interface TeacherSettingsState {
  settings: TeacherSettings | null;
  notifications: TeacherNotification[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;
  fetchSettings: () => Promise<void>;
  updateSettings: (newSettings: Partial<TeacherSettings>) => Promise<void>;
  fetchNotifications: () => Promise<void>;
  fetchUnreadCount: () => Promise<void>;
  markNotificationRead: (id: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
}

export const useTeacherSettingsStore = create<TeacherSettingsState>((set) => ({
  settings: null,
  notifications: [],
  unreadCount: 0,
  isLoading: false,
  error: null,

  fetchSettings: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await teacherApi.getSettings();
      set({ settings: data, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch settings', isLoading: false });
    }
  },

  updateSettings: async (newSettings) => {
    try {
      const updated = await teacherApi.updateSettings(newSettings);
      set((state) => ({
        settings: state.settings ? { ...state.settings, ...updated } : null,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to update settings' });
    }
  },

  fetchNotifications: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await teacherApi.getNotifications();
      set({ notifications: data, isLoading: false });
      set({ unreadCount: data.filter((n) => !n.isRead).length });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch notifications', isLoading: false });
    }
  },

  fetchUnreadCount: async () => {
    try {
      const data = await teacherApi.getUnreadNotificationCount();
      set({ unreadCount: data.count ?? 0 });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch unread count' });
    }
  },

  markNotificationRead: async (id) => {
    try {
      await teacherApi.markNotificationRead(id);
      set((state) => ({
        notifications: state.notifications.map((n) =>
          n.id === id ? { ...n, isRead: true } : n
        ),
        unreadCount: Math.max(0, state.unreadCount - 1),
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to mark notification as read' });
    }
  },

  markAllNotificationsRead: async () => {
    try {
      await teacherApi.markAllNotificationsRead();
      set((state) => ({
        notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
        unreadCount: 0,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to mark all notifications as read' });
    }
  },
}));
