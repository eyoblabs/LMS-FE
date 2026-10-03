import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { AssessmentCard, AssessmentSession } from "@/types/student";
import axiosInstance from "@/lib/axios";

interface StudentAssessmentsState {
  cards: AssessmentCard[];
  session: AssessmentSession | null;
  isSubmitting: boolean;
  fetchAssessments: () => Promise<void>;
  startSession: (id: string) => void;
  selectAnswer: (questionId: string, optionId: string) => void;
  tickTimer: () => void;
  resetSession: () => void;
  submitSession: () => Promise<boolean>;
}

export const useStudentAssessmentsStore = create<StudentAssessmentsState>()(
  devtools((set, get) => ({
    cards: [],
    session: null,
    isSubmitting: false,

    fetchAssessments: async () => {
      try {
        const res = await axiosInstance.get("/api/student/assessments");
        if (Array.isArray(res.data)) set({ cards: res.data });
        else set({ cards: [] });
      } catch {
        set({ cards: [] });
      }
    },

    startSession: (id: string) => {
      const card = get().cards.find((c) => c.id === id);
      if (!card) return;
      set({
        session: {
          assessmentId: id,
          totalQuestions: card.questionCount,
          currentPage: 1,
          timeRemainingSeconds: card.timeLimitMinutes * 60,
          questions: [],
          selectedAnswers: {},
        },
      });
    },

    selectAnswer: (questionId, optionId) =>
      set((s) => {
        if (!s.session) return s;
        return {
          session: {
            ...s.session,
            selectedAnswers: { ...s.session.selectedAnswers, [questionId]: optionId },
          },
        };
      }),

    tickTimer: () =>
      set((s) => {
        if (!s.session || s.session.timeRemainingSeconds <= 0) return s;
        return {
          session: {
            ...s.session,
            timeRemainingSeconds: s.session.timeRemainingSeconds - 1,
          },
        };
      }),

    resetSession: () => set({ session: null }),

    submitSession: async () => {
      const { session } = get();
      if (!session) return false;
      set({ isSubmitting: true });
      try {
        await axiosInstance.post(`/api/student/assessments/${session.assessmentId}/submit`, {
          answers: session.selectedAnswers,
        });
      } catch { /* fallback */ }
      set({ isSubmitting: false, session: null });
      return true;
    },
  }))
);
