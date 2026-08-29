import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import { TeacherNotification, TeacherSettings } from '@/types/teacher';
import type { RealtimeNotification } from '@/hooks/useNotificationsSocket';

interface TeacherSettingsState {
  settings: TeacherSettings | null;
  notifications: TeacherNotification[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;
  fetchSettings: () => Promise<void>;
  updateSettings: (newSettings: Partial<TeacherSettings>) => Promise<void>;
  /** Persists only the language switch — no toast, used by the i18n toggle. */
  changeLanguage: (newLanguage: TeacherSettings["language"]) => Promise<void>;
  fetchNotifications: () => Promise<void>;
  fetchUnreadCount: () => Promise<void>;
  markNotificationRead: (id: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  deleteNotification: (id: string) => Promise<boolean>;
  receiveNotification: (notification: RealtimeNotification) => void;
  setUnreadCount: (count: number) => void;
}

export const useTeacherSettingsStore = create<TeacherSettingsState>()(
  devtools((set, get) => ({
    settings: null,
    notifications: [],
    unreadCount: 0,
    isLoading: false,
    error: null,

    fetchSettings: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<TeacherSettings>('/api/teacher/settings');
        set({ settings: res.data, isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch settings';
        set({ error: message, isLoading: false });
      }
    },

    updateSettings: async (newSettings) => {
      try {
        const res = await axiosInstance.patch<TeacherSettings>('/api/teacher/settings', newSettings);
        set((state) => ({
          settings: state.settings ? { ...state.settings, ...res.data } : null,
        }));
        notifySuccess('Settings saved.');
      } catch (err: unknown) {
        set({ error: 'Failed to update settings' });
        notifyError(err, 'Failed to save your settings. Please try again.');
      }
    },

    changeLanguage: async (newLanguage) => {
      const prev = get().settings;
      // Optimistic — the language toggle must feel instant.
      set((state) => ({
        settings: state.settings ? { ...state.settings, language: newLanguage } : state.settings,
      }));
      try {
        await axiosInstance.patch<TeacherSettings>('/api/teacher/settings', { language: newLanguage });
        set({ error: null });
      } catch (err: unknown) {
        // Roll back on failure so UI matches what the server actually has.
        if (prev) set({ settings: prev });
        notifyError(err, 'Could not save your language preference.');
      }
    },

    fetchNotifications: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<TeacherNotification[]>('/api/teacher/notifications');
        const data = Array.isArray(res.data) ? res.data : [];
        set({
          notifications: data,
          unreadCount: data.filter((n) => !n.isRead).length,
          isLoading: false,
        });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch notifications';
        set({ error: message, isLoading: false });
      }
    },

    fetchUnreadCount: async () => {
      try {
        const res = await axiosInstance.get<{ count: number }>('/api/teacher/notifications/unread-count');
        set({ unreadCount: res.data?.count ?? 0 });
      } catch (err: unknown) {
        console.error('Failed to fetch unread count:', err);
      }
    },

    markNotificationRead: async (id) => {
      try {
        await axiosInstance.post(`/api/teacher/notifications/${id}/read`);
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, isRead: true } : n
          ),
          unreadCount: Math.max(0, state.unreadCount - 1),
        }));
      } catch (err: unknown) {
        console.error('Failed to mark notification read:', err);
      }
    },

    markAllNotificationsRead: async () => {
      try {
        await axiosInstance.post('/api/teacher/notifications/mark-all-read');
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
          unreadCount: 0,
        }));
      } catch (err: unknown) {
        console.error('Failed to mark all notifications read:', err);
      }
    },

    deleteNotification: async (id) => {
      try {
        await axiosInstance.delete(`/api/teacher/notifications/${id}`);
        set((state) => {
          const removed = state.notifications.find((n) => n.id === id);
          return {
            notifications: state.notifications.filter((n) => n.id !== id),
            unreadCount: removed && !removed.isRead
              ? Math.max(0, state.unreadCount - 1)
              : state.unreadCount,
            error: null,
          };
        });
        notifySuccess('Notification deleted.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to delete notification' });
        notifyError(err, 'Failed to delete the notification. Please try again.');
        return false;
      }
    },

    // Realtime WS handlers — keep list + badge in sync without refetching.
    receiveNotification: (notification) => {
      const mapped: TeacherNotification = {
        id: notification.id,
        type: 'warning',
        title: notification.title,
        description: notification.body,
        time: 'Just now',
        category: 'Announcements',
        isRead: false,
      };
      set((state) => ({
        notifications: [mapped, ...state.notifications],
        unreadCount: state.unreadCount + 1,
      }));
    },

    setUnreadCount: (count) => {
      set({ unreadCount: Math.max(0, count) });
    },
  }))
);
