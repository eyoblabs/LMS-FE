import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import { TeacherAssignment, TeacherSubmission } from '@/types/teacher';interface CreateAssignmentPayload {
  courseId: string;
  title: string;
  description?: string;
  totalPoints?: number;
  dueDate?: string;
}

interface TeacherAssignmentsState {
  assignments: TeacherAssignment[];
  submissions: TeacherSubmission[];
  isLoading: boolean;
  submissionsLoading: boolean;
  error: string | null;
  fetchAssignments: () => Promise<void>;
  createAssignment: (payload: CreateAssignmentPayload) => Promise<boolean>;
  fetchSubmissions: (courseId: string, assignmentId: string) => Promise<void>;
  gradeSubmission: (
    courseId: string,
    assignmentId: string,
    submissionId: string,
    payload: { score: number; feedback?: string }
  ) => Promise<void>;
}

export const useTeacherAssignmentsStore = create<TeacherAssignmentsState>()(
  devtools((set, get) => ({
    assignments: [],
    submissions: [],
    isLoading: false,
    submissionsLoading: false,
    error: null,

    fetchAssignments: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<TeacherAssignment[]>('/api/teacher/assignments');
        set({ assignments: Array.isArray(res.data) ? res.data : [], isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch assignments';
        set({ error: message, isLoading: false });
      }
    },

    createAssignment: async (payload) => {
      const { courseId, ...body } = payload;
      try {
        await axiosInstance.post(`/api/teacher/courses/${courseId}/assignments`, body);
        notifySuccess('Assignment created.');
        await get().fetchAssignments();
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to create assignment' });
        notifyError(err, 'Failed to create the assignment. Please try again.');
        return false;
      }
    },

    fetchSubmissions: async (courseId, assignmentId) => {
      set({ submissionsLoading: true, error: null });
      try {
        const res = await axiosInstance.get<TeacherSubmission[]>(
          `/api/teacher/courses/${courseId}/assignments/${assignmentId}/submissions`
        );
        set({ submissions: Array.isArray(res.data) ? res.data : [], submissionsLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch submissions';
        set({ error: message, submissionsLoading: false });
      }
    },

    gradeSubmission: async (courseId, assignmentId, submissionId, payload) => {
      try {
        await axiosInstance.post(
          `/api/teacher/courses/${courseId}/assignments/${assignmentId}/submissions/${submissionId}/grade`,
          payload
        );
        set((state) => ({
          submissions: state.submissions.map((s) =>
            s.id === submissionId
              ? { ...s, status: 'graded', score: payload.score, feedback: payload.feedback }
              : s
          ),
          error: null,
        }));
        notifySuccess('Submission graded. The student will see their score.');
      } catch (err: unknown) {
        set({ error: 'Failed to grade submission' });
        notifyError(err, 'Failed to save the grade. Please try again.');
      }
    },
  }))
);
