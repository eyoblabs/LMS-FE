import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { AssessmentCard, AssessmentSession } from "@/types/student";
import axiosInstance from "@/lib/axios";

export interface AssessmentResult {
  score: number;
  passed: boolean;
  submittedAt?: string;
}

interface StudentAssessmentsState {
  cards: AssessmentCard[];
  session: AssessmentSession | null;
  submissionResult: AssessmentResult | null;
  isLoading: boolean;
  isSessionLoading: boolean;
  isSubmitting: boolean;
  error: string | null;
  fetchAssessments: () => Promise<void>;
  startSession: (id: string) => Promise<boolean>;
  selectAnswer: (questionId: string, optionId: string) => void;
  tickTimer: () => void;
  resetSession: () => void;
  submitSession: () => Promise<boolean>;
}

export const useStudentAssessmentsStore = create<StudentAssessmentsState>()(
  devtools((set, get) => ({
    cards: [],
    session: null,
    submissionResult: null,
    isLoading: false,
    isSessionLoading: false,
    isSubmitting: false,
    error: null,

    fetchAssessments: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<AssessmentCard[]>("/api/student/assessments");
        set({
          cards: Array.isArray(res.data) ? res.data : [],
          isLoading: false,
        });
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to load assessments";
        set({ cards: [], error: msg, isLoading: false });
      }
    },

    startSession: async (id: string) => {
      set({ isSessionLoading: true, error: null, submissionResult: null });
      try {
        const res = await axiosInstance.get<AssessmentSession>(
          `/api/student/assessments/${id}/session`
        );
        if (res.data && res.data.questions) {
          set({
            session: res.data,
            isSessionLoading: false,
            error: null,
          });
          return true;
        }
        set({
          isSessionLoading: false,
          error: "Failed to initialize assessment session",
        });
        return false;
      } catch (err: unknown) {
        interface ErrorResponse {
          response?: {
            data?: {
              error?: string;
              detail?: string;
            };
          };
          message?: string;
        }
        const errObj = err as ErrorResponse;
        const msg =
          errObj.response?.data?.error ||
          errObj.response?.data?.detail ||
          (err instanceof Error ? err.message : "Failed to load quiz session");
        set({ isSessionLoading: false, error: msg, session: null });
        return false;
      }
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

    resetSession: () => set({ session: null, submissionResult: null, error: null }),

    submitSession: async () => {
      const { session } = get();
      if (!session) return false;
      set({ isSubmitting: true, error: null });
      try {
        const res = await axiosInstance.post<{
          score: number;
          passed: boolean;
          submitted_at?: string;
          submittedAt?: string;
        }>("/api/student/assessments/submit", {
          assessmentId: session.assessmentId,
          answers: session.selectedAnswers,
        });

        if (res.status >= 200 && res.status < 300) {
          const result: AssessmentResult = {
            score: res.data.score,
            passed: res.data.passed,
            submittedAt: res.data.submitted_at || res.data.submittedAt,
          };
          set({
            isSubmitting: false,
            submissionResult: result,
          });
          return true;
        }
        set({ isSubmitting: false, error: "Failed to submit assessment" });
        return false;
      } catch (err: unknown) {
        interface ErrorResponse {
          response?: {
            data?: {
              error?: string;
              detail?: string;
            };
          };
          message?: string;
        }
        const errObj = err as ErrorResponse;
        const msg =
          errObj.response?.data?.error ||
          errObj.response?.data?.detail ||
          (err instanceof Error ? err.message : "Assessment submission failed");
        set({ isSubmitting: false, error: msg });
        return false;
      }
    },
  }))
);
