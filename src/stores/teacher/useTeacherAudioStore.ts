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
  errorCode: string | null;
  fetchAssignments: () => Promise<void>;
  fetchSubmissions: () => Promise<void>;
  fetchFeedback: () => Promise<void>;
  submitFeedback: (payload: {
    submission: string;
    grade?: number;
    notes?: string;
    feedbackAudioFile?: File;
    /** Present when re-grading; the submission payload already carries it. */
    feedbackId?: string;
  }) => Promise<boolean>;
}

/** Pulls `{ error, code }` out of a proxy response, or null if it succeeded. */
const readFailure = (data: unknown): { error: string; code: string } | null => {
  if (typeof data !== 'object' || data === null) return null;
  const record = data as { error?: unknown; code?: unknown };
  if (typeof record.error !== 'string') return null;
  return {
    error: record.error,
    code: typeof record.code === 'string' ? record.code : 'unknown',
  };
};

export const useTeacherAudioStore = create<TeacherAudioState>()(
  devtools((set, get) => ({
    assignments: [],
    submissions: [],
    feedback: [],
    isLoading: false,
    error: null,
    errorCode: null,

    fetchAssignments: async () => {
      set({ isLoading: true, error: null, errorCode: null });
      try {
        const res = await axiosInstance.get<AudioAssignment[]>('/api/teacher/audio/assignments');
        set({ assignments: Array.isArray(res.data) ? res.data : [], isLoading: false });
      } catch (err: unknown) {
        // Surface the failure instead of leaving an empty list, which is
        // indistinguishable from "no assignments".
        const failure = readFailure((err as { response?: { data?: unknown } })?.response?.data);
        set({
          error: failure?.error ?? 'Failed to fetch audio assignments',
          errorCode: failure?.code ?? 'unknown',
          isLoading: false,
        });
      }
    },

    fetchSubmissions: async () => {
      set({ isLoading: true, error: null, errorCode: null });
      try {
        const res = await axiosInstance.get<AudioSubmission[]>('/api/teacher/audio/submissions');
        set({ submissions: Array.isArray(res.data) ? res.data : [], isLoading: false });
      } catch (err: unknown) {
        const failure = readFailure((err as { response?: { data?: unknown } })?.response?.data);
        set({
          error: failure?.error ?? 'Failed to fetch audio submissions',
          errorCode: failure?.code ?? 'unknown',
          isLoading: false,
        });
      }
    },

    fetchFeedback: async () => {
      set({ isLoading: true, error: null, errorCode: null });
      try {
        const res = await axiosInstance.get<AudioFeedback[]>('/api/teacher/audio/feedback');
        set({ feedback: Array.isArray(res.data) ? res.data : [], isLoading: false });
      } catch (err: unknown) {
        const failure = readFailure((err as { response?: { data?: unknown } })?.response?.data);
        set({
          error: failure?.error ?? 'Failed to fetch audio feedback',
          errorCode: failure?.code ?? 'unknown',
          isLoading: false,
        });
      }
    },

    submitFeedback: async ({ submission, grade, notes, feedbackAudioFile, feedbackId }) => {
      // `AudioFeedback.submission` is a OneToOne on the backend, so a second
      // POST for the same submission is a 500. Re-grading is a PATCH instead.
      const existing = get().feedback.find((f) => f.submission === submission);
      const targetId = feedbackId ?? existing?.id;

      try {
        const formData = new FormData();
        if (grade !== undefined) formData.append('grade', String(grade));
        if (notes) formData.append('notes', notes);
        if (feedbackAudioFile) formData.append('feedback_audio_file', feedbackAudioFile);

        const res = targetId
          ? await axiosInstance.patch<AudioFeedback>(
              `/api/teacher/audio/feedback/${targetId}`,
              formData,
              { headers: { 'Content-Type': 'multipart/form-data' } }
            )
          : await axiosInstance.post<AudioFeedback>('/api/teacher/audio/feedback', formData, {
              headers: { 'Content-Type': 'multipart/form-data' },
            });

        const saved = res.data;
        set((state) => ({
          feedback: saved
            ? state.feedback.some((f) => f.id === saved.id)
              ? state.feedback.map((f) => (f.id === saved.id ? saved : f))
              : [saved, ...state.feedback]
            : state.feedback,
          error: null,
          errorCode: null,
        }));
        notifySuccess(targetId ? 'Feedback updated.' : 'Feedback sent to the student.');
        return true;
      } catch (err: unknown) {
        const failure = readFailure((err as { response?: { data?: unknown } })?.response?.data);
        set({ error: failure?.error ?? 'Failed to submit feedback', errorCode: failure?.code ?? 'unknown' });
        notifyError(
          err,
          failure?.error ?? (targetId
            ? 'Failed to update the feedback. Please try again.'
            : 'Failed to send the feedback. Please try again.')
        );
        return false;
      }
    },
  }))
);
