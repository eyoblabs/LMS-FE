import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import {
  AudioAssignment,
  AudioSubmission,
  AudioFeedback,
} from '@/types/teacher';

interface TeacherAudioState {
  assignments: AudioAssignment[];
  submissions: AudioSubmission[];
  feedback: AudioFeedback[];
  isLoading: boolean;
  error: string | null;
  fetchAssignments: () => Promise<void>;
  fetchSubmissions: () => Promise<void>;
  fetchFeedback: () => Promise<void>;
  submitFeedback: (payload: {
    submission: string;
    grade?: number;
    notes?: string;
    feedbackAudioFile?: File;
  }) => Promise<boolean>;
}

export const useTeacherAudioStore = create<TeacherAudioState>()(
  devtools((set) => ({
    assignments: [],
    submissions: [],
    feedback: [],
    isLoading: false,
    error: null,

    fetchAssignments: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<AudioAssignment[]>('/api/teacher/audio/assignments');
        set({ assignments: Array.isArray(res.data) ? res.data : [], isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch audio assignments';
        set({ error: message, isLoading: false });
      }
    },

    fetchSubmissions: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<AudioSubmission[]>('/api/teacher/audio/submissions');
        set({ submissions: Array.isArray(res.data) ? res.data : [], isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch audio submissions';
        set({ error: message, isLoading: false });
      }
    },

    fetchFeedback: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<AudioFeedback[]>('/api/teacher/audio/feedback');
        set({ feedback: Array.isArray(res.data) ? res.data : [], isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch audio feedback';
        set({ error: message, isLoading: false });
      }
    },

    submitFeedback: async ({ submission, grade, notes, feedbackAudioFile }) => {
      try {
        const formData = new FormData();
        formData.append('submission', submission);
        if (grade !== undefined) formData.append('grade', String(grade));
        if (notes) formData.append('notes', notes);
        if (feedbackAudioFile) formData.append('feedback_audio_file', feedbackAudioFile);

        const res = await axiosInstance.post<AudioFeedback>('/api/teacher/audio/feedback', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        const created = res.data;
        set((state) => ({
          feedback: created ? [created, ...state.feedback] : state.feedback,
          error: null,
        }));
        notifySuccess('Feedback sent to the student.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to submit feedback' });
        notifyError(err, 'Failed to send the feedback. Please try again.');
        return false;
      }
    },
  }))
);
