import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { AssessmentCard, AssessmentSession } from "@/types/student";
import axiosInstance from "@/lib/axios";

interface StudentAssessmentsState {
  cards: AssessmentCard[];
  session: AssessmentSession | null;
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;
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
    isLoading: false,
    isSubmitting: false,
    error: null,

    fetchAssessments: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get("/api/student/assessments");
        set({
          cards: Array.isArray(res.data) ? res.data : [],
          isLoading: false,
        });
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to load assessments";
        set({ cards: [], error: msg, isLoading: false });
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
      set({ isSubmitting: true, error: null });
      try {
        const res = await axiosInstance.post("/api/student/assessments/submit", {
          assessmentId: session.assessmentId,
          answers: session.selectedAnswers,
        });
        if (res.status >= 200 && res.status < 300) {
          set({ isSubmitting: false });
          return true;
        }
        set({ isSubmitting: false, error: "Failed to submit assessment" });
        return false;
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Assessment submission failed";
        set({ isSubmitting: false, error: msg });
        return false;
      }
    },
  }))
);
