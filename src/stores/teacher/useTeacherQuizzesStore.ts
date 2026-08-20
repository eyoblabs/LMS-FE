import { create } from 'zustand';
import { teacherApi, TeacherQuiz, TeacherQuizPayload, TeacherAttempt } from '@/lib/api/teacherApi';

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

export const useTeacherQuizzesStore = create<TeacherQuizzesState>((set) => ({
  quizzes: [],
  attempts: [],
  isLoading: false,
  attemptsLoading: false,
  error: null,

  fetchQuizzes: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await teacherApi.getQuizzes();
      set({ quizzes: data || [], isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch quizzes', isLoading: false });
    }
  },

  createQuiz: async (courseId, payload) => {
    try {
      const created = await teacherApi.createQuiz(courseId, payload);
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
      }
      return !!quiz.id;
    } catch (err: any) {
      set({ error: err.message || 'Failed to create quiz' });
      return false;
    }
  },

  updateQuiz: async (courseId, quizId, payload) => {
    try {
      const updated = await teacherApi.updateQuiz(courseId, quizId, payload);
      set((state) => ({
        quizzes: state.quizzes.map((q) => (q.id === quizId ? { ...q, ...updated } : q)),
        error: null,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to update quiz' });
    }
  },

  deleteQuiz: async (courseId, quizId) => {
    try {
      await teacherApi.deleteQuiz(courseId, quizId);
      set((state) => ({
        quizzes: state.quizzes.filter((q) => q.id !== quizId),
        attempts: [],
        error: null,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to delete quiz' });
    }
  },

  publishQuiz: async (courseId, quizId) => {
    try {
      await teacherApi.publishQuiz(courseId, quizId);
      set((state) => ({
        quizzes: state.quizzes.map((q) => (q.id === quizId ? { ...q, status: 'Published' } : q)),
        error: null,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to publish quiz' });
    }
  },

  unpublishQuiz: async (courseId, quizId) => {
    try {
      await teacherApi.unpublishQuiz(courseId, quizId);
      set((state) => ({
        quizzes: state.quizzes.map((q) => (q.id === quizId ? { ...q, status: 'Draft' } : q)),
        error: null,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to unpublish quiz' });
    }
  },

  fetchAttempts: async (courseId, quizId) => {
    set({ attemptsLoading: true, error: null });
    try {
      const data = await teacherApi.getQuizAttempts(courseId, quizId);
      set({ attempts: data.results || [], attemptsLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch attempts', attemptsLoading: false });
    }
  },
}));
