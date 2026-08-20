import { create } from 'zustand';
import { TeacherAnalytics } from '@/types/teacher';
import { teacherApi } from '@/lib/api/teacherApi';

interface TeacherAnalyticsState {
  analytics: TeacherAnalytics | null;
  isLoading: boolean;
  error: string | null;
  fetchAnalytics: () => Promise<void>;
}

export const useTeacherAnalyticsStore = create<TeacherAnalyticsState>((set) => ({
  analytics: null,
  isLoading: false,
  error: null,

  fetchAnalytics: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await teacherApi.getAnalytics();
      set({ analytics: data, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch analytics', isLoading: false });
    }
  }
}));
