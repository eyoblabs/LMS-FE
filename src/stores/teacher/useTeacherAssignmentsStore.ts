import { create } from 'zustand';
import { teacherApi, TeacherAssignment, TeacherSubmission } from '@/lib/api/teacherApi';

interface TeacherAssignmentsState {
  assignments: TeacherAssignment[];
  submissions: TeacherSubmission[];
  isLoading: boolean;
  submissionsLoading: boolean;
  error: string | null;
  fetchAssignments: () => Promise<void>;
  fetchSubmissions: (courseId: string, assignmentId: string) => Promise<void>;
  gradeSubmission: (
    courseId: string,
    assignmentId: string,
    submissionId: string,
    payload: { score: number; feedback?: string }
  ) => Promise<void>;
}

export const useTeacherAssignmentsStore = create<TeacherAssignmentsState>((set) => ({
  assignments: [],
  submissions: [],
  isLoading: false,
  submissionsLoading: false,
  error: null,

  fetchAssignments: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await teacherApi.getAssignments();
      set({ assignments: data || [], isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch assignments', isLoading: false });
    }
  },

  fetchSubmissions: async (courseId, assignmentId) => {
    set({ submissionsLoading: true, error: null });
    try {
      const data = await teacherApi.getAssignmentSubmissions(courseId, assignmentId);
      set({ submissions: data || [], submissionsLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch submissions', submissionsLoading: false });
    }
  },

  gradeSubmission: async (courseId, assignmentId, submissionId, payload) => {
    try {
      await teacherApi.gradeSubmission(courseId, assignmentId, submissionId, payload);
      set((state) => ({
        submissions: state.submissions.map((s) =>
          s.id === submissionId
            ? { ...s, status: 'graded', score: payload.score, feedback: payload.feedback }
            : s
        ),
        error: null,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to grade submission' });
    }
  },
}));
