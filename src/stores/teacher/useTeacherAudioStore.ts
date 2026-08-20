import { create } from 'zustand';
import {
  teacherApi,
  AudioAssignment,
  AudioSubmission,
  AudioFeedback,
} from '@/lib/api/teacherApi';

interface TeacherAudioState {
  assignments: AudioAssignment[];
  submissions: AudioSubmission[];
  feedback: AudioFeedback[];
  isLoading: boolean;
  error: string | null;
  fetchAssignments: () => Promise<void>;
  fetchSubmissions: () => Promise<void>;
  fetchFeedback: () => Promise<void>;
  submitFeedback: (payload: { submission: string; grade?: number; notes?: string; feedbackAudioFile?: File }) => Promise<boolean>;
}

export const useTeacherAudioStore = create<TeacherAudioState>((set) => ({
  assignments: [],
  submissions: [],
  feedback: [],
  isLoading: false,
  error: null,

  fetchAssignments: async () => {
    set({ isLoading: true, error: null });
    try {
      const assignments = await teacherApi.getAudioAssignments();
      set({ assignments, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch audio assignments', isLoading: false });
    }
  },

  fetchSubmissions: async () => {
    set({ isLoading: true, error: null });
    try {
      const submissions = await teacherApi.getAudioSubmissions();
      set({ submissions, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch audio submissions', isLoading: false });
    }
  },

  fetchFeedback: async () => {
    set({ isLoading: true, error: null });
    try {
      const feedback = await teacherApi.getAudioFeedback();
      set({ feedback, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch audio feedback', isLoading: false });
    }
  },

  submitFeedback: async ({ submission, grade, notes, feedbackAudioFile }) => {
    try {
      const created = await teacherApi.createAudioFeedback({ submission, grade, notes, feedback_audio_file: feedbackAudioFile });
      set((state) => ({
        feedback: created ? [created, ...state.feedback] : state.feedback,
        submissions: state.submissions.map((s) =>
          s.id === submission ? { ...s, status: 'graded', feedback: created } : s
        ),
        error: null,
      }));
      return true;
    } catch (err: any) {
      set({ error: err.message || 'Failed to submit feedback' });
      return false;
    }
  },
}));
