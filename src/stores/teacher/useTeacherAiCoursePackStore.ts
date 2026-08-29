import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import { AiLessonResult } from '@/types/teacher';

export interface GeneratedQuizData {
  quizId?: string;
  title: string;
  questionCount: number;
  questions: {
    text: string;
    choices: string[];
    correctIndex: number;
  }[];
}

export interface GeneratedAssignmentData {
  id?: string;
  title: string;
  description: string;
  maxScore: number;
}

export interface CoursePackResult {
  lesson: AiLessonResult;
  quiz: GeneratedQuizData | null;
  assignments: GeneratedAssignmentData[];
}

interface TeacherAiCoursePackState {
  isGenerating: boolean;
  result: CoursePackResult | null;
  error: string | null;
  synthesizingAudio: boolean;
  lessonAudioUrl: string | null;

  generateCoursePack: (
    lessonId: string,
    topic: string,
    options?: { includeQuiz?: boolean; includeAssignment?: boolean }
  ) => Promise<CoursePackResult | null>;

  synthesizeAudio: (lessonId: string, text?: string, language?: string) => Promise<string | null>;
  clearResult: () => void;
}

export const useTeacherAiCoursePackStore = create<TeacherAiCoursePackState>()(
  devtools((set) => ({
    isGenerating: false,
    result: null,
    error: null,
    synthesizingAudio: false,
    lessonAudioUrl: null,

    clearResult: () => set({ result: null, error: null, lessonAudioUrl: null }),

    generateCoursePack: async (lessonId, topic, options = {}) => {
      set({ isGenerating: true, error: null });
      try {
        const res = await axiosInstance.post<CoursePackResult>(
          '/api/teacher/ai/blueprints/generate-course-pack',
          {
            lesson_id: lessonId,
            topic: topic.trim(),
            include_quiz: options.includeQuiz ?? true,
            include_assignment: options.includeAssignment ?? true,
          }
        );

        const result = res.data;
        set({ result, isGenerating: false, error: null });
        notifySuccess(`Course Material Pack generated: ${result.lesson.title}`);
        return result;
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to generate course pack';
        set({ error: message, isGenerating: false });
        notifyError(err, 'Failed to generate course materials. Please try again.');
        return null;
      }
    },

    synthesizeAudio: async (lessonId, text, language = 'am') => {
      set({ synthesizingAudio: true, error: null });
      try {
        const res = await axiosInstance.post<{ audioUrl: string; audioPath: string }>(
          '/api/teacher/ai/audio/synthesize-lesson',
          {
            lesson_id: lessonId,
            text,
            language,
          }
        );
        const url = res.data.audioUrl;
        set({ lessonAudioUrl: url, synthesizingAudio: false });
        notifySuccess('Audio synthesized successfully via AddisAI!');
        return url;
      } catch (err: unknown) {
        set({ synthesizingAudio: false });
        notifyError(err, 'Failed to synthesize audio for lesson.');
        return null;
      }
    },
  }))
);
