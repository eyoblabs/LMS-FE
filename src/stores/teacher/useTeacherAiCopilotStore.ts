import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';

export interface ScripturePopup {
  reference: string;
  text: string;
  relevance: string;
}

export interface PatristicSource {
  fatherName: string;
  book: string;
  quote: string;
}

export interface QuestionCluster {
  theme: string;
  questionCount: number;
  sampleQuestions: string[];
  suggestedTalkingPoints: string;
}

export interface CoPilotAnalysisResult {
  scripturePopups: ScripturePopup[];
  patristicSources: PatristicSource[];
  questionClusters: QuestionCluster[];
}

interface TeacherAiCopilotState {
  isAnalyzing: boolean;
  scripturePopups: ScripturePopup[];
  patristicSources: PatristicSource[];
  questionClusters: QuestionCluster[];
  autoAnalyze: boolean;
  lastAnalyzedAt: Date | null;

  toggleAutoAnalyze: () => void;
  analyzeStream: (sessionId: string, recentTranscript?: string, recentQuestions?: string[]) => Promise<void>;
  dismissScripturePopup: (index: number) => void;
  clearCopilot: () => void;
}

export const useTeacherAiCopilotStore = create<TeacherAiCopilotState>()(
  devtools((set) => ({
    isAnalyzing: false,
    scripturePopups: [],
    patristicSources: [],
    questionClusters: [],
    autoAnalyze: true,
    lastAnalyzedAt: null,

    toggleAutoAnalyze: () => set((state) => ({ autoAnalyze: !state.autoAnalyze })),

    dismissScripturePopup: (index) =>
      set((state) => ({
        scripturePopups: state.scripturePopups.filter((_, i) => i !== index),
      })),

    clearCopilot: () =>
      set({
        scripturePopups: [],
        patristicSources: [],
        questionClusters: [],
        lastAnalyzedAt: null,
      }),

    analyzeStream: async (sessionId, recentTranscript, recentQuestions) => {
      set({ isAnalyzing: true });
      try {
        const res = await axiosInstance.post<CoPilotAnalysisResult>(
          '/api/teacher/ai/copilot/analyze',
          {
            session_id: sessionId,
            recent_transcript: recentTranscript || '',
            recent_questions: recentQuestions || [],
          }
        );

        const d = res.data;
        set((state) => ({
          scripturePopups: [
            ...(d.scripturePopups || []),
            ...state.scripturePopups.slice(0, 3),
          ],
          patristicSources: d.patristicSources || state.patristicSources,
          questionClusters: d.questionClusters || state.questionClusters,
          isAnalyzing: false,
          lastAnalyzedAt: new Date(),
        }));
      } catch {
        set({ isAnalyzing: false });
      }
    },
  }))
);
