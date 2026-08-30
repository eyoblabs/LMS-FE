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
  error: string | null;
  scripturePopups: ScripturePopup[];
  patristicSources: PatristicSource[];
  questionClusters: QuestionCluster[];
  autoAnalyze: boolean;
  lastAnalyzedAt: Date | null;

  toggleAutoAnalyze: () => void;
  analyzeStream: (sessionId: string, recentTranscript?: string, recentQuestions?: string[]) => Promise<void>;
  dismissScripturePopup: (index: number) => void;
  clearCopilot: () => void;
  clearError: () => void;
}

export const useTeacherAiCopilotStore = create<TeacherAiCopilotState>()(
  devtools((set) => ({
    isAnalyzing: false,
    error: null,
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
        error: null,
      }),

    clearError: () => set({ error: null }),

    analyzeStream: async (sessionId, recentTranscript, recentQuestions) => {
      set({ isAnalyzing: true, error: null });
      console.log('[CoPilot] Sending analysis request...', { sessionId, recentTranscript, recentQuestions });
      try {
        const res = await axiosInstance.post<CoPilotAnalysisResult>(
          '/api/teacher/ai/copilot/analyze',
          {
            session_id: sessionId,
            recent_transcript: recentTranscript || '',
            recent_questions: recentQuestions || [],
          }
        );

        console.log('[CoPilot] Response received:', res.data);
        const d = res.data;

        if (!d.scripturePopups && !d.patristicSources && !d.questionClusters) {
          console.warn('[CoPilot] Empty response data:', d);
          set({
            isAnalyzing: false,
            error: (d as unknown as Record<string, unknown>).error as string || 'No results returned from AI. Check backend logs.',
          });
          return;
        }

        set((state) => ({
          scripturePopups: [
            ...(d.scripturePopups || []),
            ...state.scripturePopups.slice(0, 3),
          ],
          patristicSources: d.patristicSources || state.patristicSources,
          questionClusters: d.questionClusters || state.questionClusters,
          isAnalyzing: false,
          error: null,
          lastAnalyzedAt: new Date(),
        }));
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        console.error('[CoPilot] Analysis failed:', err);
        set({ isAnalyzing: false, error: message });
      }
    },
  }))
);
