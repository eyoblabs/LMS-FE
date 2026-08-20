import { create } from 'zustand';
import { Student } from '@/types/teacher';
import { teacherApi } from '@/lib/api/teacherApi';

interface TeacherStudentsState {
  students: Student[];
  isLoading: boolean;
  error: string | null;
  fetchStudents: () => Promise<void>;
}

export const useTeacherStudentsStore = create<TeacherStudentsState>((set) => ({
  students: [],
  isLoading: false,
  error: null,
  
  fetchStudents: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await teacherApi.getStudents();
      set({ students: data || [], isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch students', isLoading: false });
    }
  }
}));
