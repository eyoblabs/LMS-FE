import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';

export interface ManuscriptAnalysisResult {
  manuscriptTitle: string;
  scriptStyle: string;
  geezTranscription: string;
  amharicTranslation: string;
  englishTranslation: string;
  andemtaCommentary: string;
  theologicalThemes: string[];
  scriptureCrossRefs: { reference: string; text: string }[];
  rawExtractedText: string;
}

interface TeacherAiManuscriptState {
  isAnalyzing: boolean;
  result: ManuscriptAnalysisResult | null;
  error: string | null;
  previewImageUrl: string | null;

  analyzeManuscript: (file: File) => Promise<ManuscriptAnalysisResult | null>;
  setPreviewImage: (url: string | null) => void;
  clearResult: () => void;
}

export const useTeacherAiManuscriptStore = create<TeacherAiManuscriptState>()(
  devtools((set) => ({
    isAnalyzing: false,
    result: null,
    error: null,
    previewImageUrl: null,

    setPreviewImage: (url) => set({ previewImageUrl: url }),
    clearResult: () => set({ result: null, error: null, previewImageUrl: null }),

    analyzeManuscript: async (file: File) => {
      set({ isAnalyzing: true, error: null });
      try {
        const formData = new FormData();
        formData.append('image', file);

        const res = await axiosInstance.post<ManuscriptAnalysisResult>(
          '/api/teacher/ai/manuscripts/analyze',
          formData,
          {
            headers: { 'Content-Type': 'multipart/form-data' },
          }
        );

        const result = res.data;
        set({ result, isAnalyzing: false, error: null });
        notifySuccess('Manuscript analyzed successfully!');
        return result;
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to analyze manuscript';
        set({ error: message, isAnalyzing: false });
        notifyError(err, 'Failed to extract and analyze the manuscript image. Please try again.');
        return null;
      }
    },
  }))
);
