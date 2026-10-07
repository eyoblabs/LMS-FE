import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { ProgramDetailData } from '@/types/student/program';

interface StudentProgramsState {
  program: ProgramDetailData | null;
  isLoading: boolean;
  error: string | null;
  fetchProgramDetail: () => Promise<void>;
}

export const useStudentProgramsStore = create<StudentProgramsState>()(
  devtools((set) => ({
    program: null,
    isLoading: true,
    error: null,

    fetchProgramDetail: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<ProgramDetailData>('/api/student/programs/active');
        const payload =
          (res.data as unknown as { program?: ProgramDetailData; data?: ProgramDetailData })?.program ??
          (res.data as unknown as { data?: ProgramDetailData })?.data ??
          res.data;

        if (payload && typeof payload === 'object' && 'title' in payload) {
          set({ program: payload as ProgramDetailData, isLoading: false });
        } else {
          set({ isLoading: false });
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Failed to fetch program detail';
        set({ error: msg, isLoading: false });
      }
    },
  }))
);
