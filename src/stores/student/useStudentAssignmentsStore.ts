import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { StudentAssignment } from '@/types/student';
import axiosInstance from '@/lib/axios';

interface StudentAssignmentsState {
  assignments: StudentAssignment[];
  isLoading: boolean;
  error: string | null;
  fetchAssignments: () => Promise<void>;
  submitAssignment: (assignmentId: string, payload: FormData | Record<string, unknown>) => Promise<boolean>;
}

export const useStudentAssignmentsStore = create<StudentAssignmentsState>()(
  devtools((set) => ({
    assignments: [],
    isLoading: false,
    error: null,

    fetchAssignments: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<StudentAssignment[]>('/api/student/assignments');
        set({ assignments: Array.isArray(res.data) ? res.data : [], isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch assignments';
        set({ error: message, isLoading: false });
      }
    },

    submitAssignment: async (assignmentId, payload) => {
      try {
        await axiosInstance.post(`/api/student/assignments/${assignmentId}/submit`, payload);
        set((state) => ({
          assignments: state.assignments.map((a) =>
            a.id === assignmentId ? { ...a, submissionStatus: 'Submitted' } : a
          ),
        }));
        return true;
      } catch (err: unknown) {
        console.error('Failed to submit assignment:', err);
        return false;
      }
    },
  }))
);
