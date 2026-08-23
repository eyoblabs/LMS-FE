import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import { TeacherQuiz, TeacherQuizPayload, TeacherAttempt } from '@/types/teacher';

interface TeacherQuizzesState {
  quizzes: TeacherQuiz[];
  attempts: TeacherAttempt[];
  isLoading: boolean;
  attemptsLoading: boolean;
  error: string | null;
  fetchQuizzes: () => Promise<void>;
  createQuiz: (courseId: string, payload: TeacherQuizPayload) => Promise<boolean>;
  updateQuiz: (courseId: string, quizId: string, payload: Partial<TeacherQuizPayload>) => Promise<void>;
  deleteQuiz: (courseId: string, quizId: string) => Promise<void>;
  publishQuiz: (courseId: string, quizId: string) => Promise<void>;
  unpublishQuiz: (courseId: string, quizId: string) => Promise<void>;
  fetchAttempts: (courseId: string, quizId: string) => Promise<void>;
}

export const useTeacherQuizzesStore = create<TeacherQuizzesState>()(
  devtools((set) => ({
    quizzes: [],
    attempts: [],
    isLoading: false,
    attemptsLoading: false,
    error: null,

    fetchQuizzes: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<TeacherQuiz[]>('/api/teacher/quizzes');
        set({ quizzes: Array.isArray(res.data) ? res.data : [], isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch quizzes';
        set({ error: message, isLoading: false });
      }
    },

    createQuiz: async (courseId, payload) => {
      try {
        const res = await axiosInstance.post<{ id: string }>(`/api/teacher/quizzes/${courseId}`, payload);
        const created = res.data;
        const quiz: TeacherQuiz = {
          id: created?.id || '',
          title: payload.title,
          courseId,
          courseTitle: '',
          questionCount: 0,
          durationMinutes: payload.time_limit_minutes || 0,
          attemptsCount: 0,
          status: 'Draft',
        };
        if (quiz.id) {
          set((state) => ({ quizzes: [quiz, ...state.quizzes], error: null }));
          notifySuccess('Quiz created as a draft.');
        }
        return !!quiz.id;
      } catch (err: unknown) {
        set({ error: 'Failed to create quiz' });
        notifyError(err, 'Failed to create the quiz. Please try again.');
        return false;
      }
    },

    updateQuiz: async (courseId, quizId, payload) => {
      try {
        await axiosInstance.patch(`/api/teacher/quizzes/${courseId}/${quizId}`, payload);
        set((state) => ({
          quizzes: state.quizzes.map((q) =>
            q.id === quizId ? { ...q, title: payload.title || q.title } : q
          ),
          error: null,
        }));
        notifySuccess('Quiz updated.');
      } catch (err: unknown) {
        set({ error: 'Failed to update quiz' });
        notifyError(err, 'Failed to save quiz changes. Please try again.');
      }
    },

    deleteQuiz: async (courseId, quizId) => {
      try {
        await axiosInstance.delete(`/api/teacher/quizzes/${courseId}/${quizId}`);
        set((state) => ({
          quizzes: state.quizzes.filter((q) => q.id !== quizId),
          error: null,
        }));
        notifySuccess('Quiz deleted.');
      } catch (err: unknown) {
        set({ error: 'Failed to delete quiz' });
        notifyError(err, 'Failed to delete the quiz. Please try again.');
      }
    },

    publishQuiz: async (courseId, quizId) => {
      try {
        await axiosInstance.post(`/api/teacher/quizzes/${courseId}/${quizId}/publish`);
        set((state) => ({
          quizzes: state.quizzes.map((q) =>
            q.id === quizId ? { ...q, status: 'Published' } : q
          ),
          error: null,
        }));
        notifySuccess('Quiz published. Students can now take it.');
      } catch (err: unknown) {
        set({ error: 'Failed to publish quiz' });
        notifyError(err, 'Failed to publish the quiz. Please try again.');
      }
    },

    unpublishQuiz: async (courseId, quizId) => {
      try {
        await axiosInstance.post(`/api/teacher/quizzes/${courseId}/${quizId}/unpublish`);
        set((state) => ({
          quizzes: state.quizzes.map((q) =>
            q.id === quizId ? { ...q, status: 'Draft' } : q
          ),
          error: null,
        }));
        notifySuccess('Quiz unpublished and moved back to draft.');
      } catch (err: unknown) {
        set({ error: 'Failed to unpublish quiz' });
        notifyError(err, 'Failed to unpublish the quiz. Please try again.');
      }
    },

    fetchAttempts: async (courseId, quizId) => {
      if (!courseId || !quizId) {
        set({ attempts: [], attemptsLoading: false });
        return;
      }
      set({ attemptsLoading: true, error: null });
      try {
        const res = await axiosInstance.get<
          TeacherAttempt[] | { results?: TeacherAttempt[]; error?: string }
        >(`/api/teacher/quizzes/${courseId}/${quizId}/attempts`);
        const data = res.data as Record<string, unknown> | TeacherAttempt[];
        const error =
          data && typeof data === 'object' && 'error' in data
            ? String((data as { error?: unknown }).error)
            : null;
        const list = Array.isArray(data)
          ? data
          : (((data as { results?: TeacherAttempt[] }).results) || []);
        set({ attempts: list, attemptsLoading: false });
        if (error) {
          notifyError(new Error(error), 'Failed to load attempt records.');
        }
      } catch (err: unknown) {
        set({ error: 'Failed to fetch attempts', attemptsLoading: false });
        notifyError(err, 'Failed to load attempt records. Please try again.');
      }
    },
  }))
);
