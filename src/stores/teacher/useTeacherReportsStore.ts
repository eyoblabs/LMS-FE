import { create } from 'zustand';
import { teacherApi } from '@/lib/api/teacherApi';

interface TeacherReportsState {
  reportData: any;
  isLoading: boolean;
  error: string | null;
  fetchReports: () => Promise<void>;
}

export const useTeacherReportsStore = create<TeacherReportsState>((set) => ({
  reportData: null,
  isLoading: false,
  error: null,

  fetchReports: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await teacherApi.getReports();
      set({ reportData: data, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch reports', isLoading: false });
    }
  },
}));
