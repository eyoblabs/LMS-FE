import { create } from 'zustand';
import { teacherApi, ProgressInsight } from '@/lib/api/teacherApi';

interface TeacherProgressState {
  insights: ProgressInsight[];
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  fetchInsights: () => Promise<void>;
  refreshInsights: (courseId: string, studentId?: string) => Promise<boolean>;
}

export const useTeacherProgressStore = create<TeacherProgressState>((set) => ({
  insights: [],
  isLoading: false,
  isRefreshing: false,
  error: null,

  fetchInsights: async () => {
    set({ isLoading: true, error: null });
    try {
      const insights = await teacherApi.getProgressInsights();
      set({ insights, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch progress insights', isLoading: false });
    }
  },

  refreshInsights: async (courseId, studentId) => {
    set({ isRefreshing: true, error: null });
    try {
      const insights = await teacherApi.refreshProgressInsights(courseId, studentId);
      set({ insights, isRefreshing: false });
      return true;
    } catch (err: any) {
      set({ error: err.message || 'Failed to refresh progress insights', isRefreshing: false });
      return false;
    }
  },
}));
