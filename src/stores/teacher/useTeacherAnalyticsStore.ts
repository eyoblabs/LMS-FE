import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { TeacherAnalytics } from '@/types/teacher';

interface TeacherAnalyticsState {
  analytics: TeacherAnalytics | null;
  isLoading: boolean;
  error: string | null;
  fetchAnalytics: () => Promise<void>;
}

export const useTeacherAnalyticsStore = create<TeacherAnalyticsState>()(
  devtools((set) => ({
    analytics: null,
    isLoading: false,
    error: null,

    fetchAnalytics: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<TeacherAnalytics>('/api/teacher/analytics');
        set({ analytics: res.data, isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch analytics';
        set({ error: message, isLoading: false });
      }
    },
  }))
);
