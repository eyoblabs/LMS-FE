import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { Student } from '@/types/teacher';

interface TeacherStudentsState {
  students: Student[];
  isLoading: boolean;
  error: string | null;
  fetchStudents: () => Promise<void>;
}

export const useTeacherStudentsStore = create<TeacherStudentsState>()(
  devtools((set) => ({
    students: [],
    isLoading: false,
    error: null,

    fetchStudents: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<Student[]>('/api/teacher/students');
        set({ students: Array.isArray(res.data) ? res.data : [], isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch students';
        set({ error: message, isLoading: false });
      }
    },
  }))
);
