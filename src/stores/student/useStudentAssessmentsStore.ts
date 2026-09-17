import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { AssessmentCard, AssessmentSession, AssessmentQuestion } from "@/types/student";
import axiosInstance from "@/lib/axios";

const MOCK_QUESTIONS: AssessmentQuestion[] = [
  {
    id: "q1", number: 1,
    text: "Which statement best describes the traditional root structure discussed in this module?",
    options: [
      { id: "q1a", label: "A", text: "It is formed from a three-letter consonantal foundation." },
      { id: "q1b", label: "B", text: "It is based only on the final vowel sound." },
      { id: "q1c", label: "C", text: "It changes with every reading context." },
      { id: "q1d", label: "D", text: "It does not affect noun formation." },
    ],
  },
  {
    id: "q2", number: 2,
    text: "Which statement best describes the traditional root structure discussed in this module?",
    options: [
      { id: "q2a", label: "A", text: "It is formed from a three-letter consonantal foundation." },
      { id: "q2b", label: "B", text: "It is based only on the final vowel sound." },
      { id: "q2c", label: "C", text: "It changes with every reading context." },
      { id: "q2d", label: "D", text: "It does not affect noun formation." },
    ],
  },
  {
    id: "q3", number: 3,
    text: "Which statement best describes the traditional root structure discussed in this module?",
    options: [
      { id: "q3a", label: "A", text: "It is formed from a three-letter consonantal foundation." },
      { id: "q3b", label: "B", text: "It is based only on the final vowel sound." },
      { id: "q3c", label: "C", text: "It changes with every reading context." },
      { id: "q3d", label: "D", text: "It does not affect noun formation." },
    ],
  },
];

const DEFAULT_CARDS: AssessmentCard[] = [
  {
    id: "geez-module-3",
    moduleLabel: "MODULE 3 ASSESSMENT",
    title: "Geez course / Knowledge check",
    subtitle: "Confirm your understanding before moving to the next lesson.",
    questionCount: 8, timeLimitMinutes: 15, passingScorePercent: 70, attemptsUsed: 2,
    autoSaveNote: "Your progress saves automatically. Once you start, your assessment timer begins.",
  },
  {
    id: "knowledge-check-2",
    moduleLabel: "MODULE 3 ASSESSMENT",
    title: "Knowledge check",
    subtitle: "Confirm your understanding before moving to the next lesson.",
    questionCount: 8, timeLimitMinutes: 15, passingScorePercent: 70, attemptsUsed: 2,
    autoSaveNote: "Your progress saves automatically. Once you start, your assessment timer begins.",
  },
];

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
    cards: DEFAULT_CARDS,
    session: null,
    isSubmitting: false,

    fetchAssessments: async () => {
      try {
        const res = await axiosInstance.get("/api/student/assessments");
        if (Array.isArray(res.data) && res.data.length > 0) set({ cards: res.data });
      } catch { /* retain mock */ }
    },

    startSession: (id: string) => {
      const card = get().cards.find((c) => c.id === id) ?? DEFAULT_CARDS[0];
      set({
        session: {
          assessmentId: id,
          totalQuestions: card.questionCount,
          currentPage: 1,
          timeRemainingSeconds: card.timeLimitMinutes * 60,
          questions: MOCK_QUESTIONS,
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
