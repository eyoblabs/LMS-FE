import { create } from 'zustand';
import {
  teacherApi,
  ModerationItem,
  ModerationPayload,
} from '@/lib/api/teacherApi';

interface TeacherModerationState {
  queue: ModerationItem[];
  isLoading: boolean;
  error: string | null;
  fetchQueue: () => Promise<void>;
  submitForModeration: (payload: ModerationPayload) => Promise<boolean>;
  reviewItem: (itemId: string, status: 'approved' | 'rejected', reviewNotes?: string) => Promise<boolean>;
}

export const useTeacherModerationStore = create<TeacherModerationState>((set) => ({
  queue: [],
  isLoading: false,
  error: null,

  fetchQueue: async () => {
    set({ isLoading: true, error: null });
    try {
      const queue = await teacherApi.getModerationQueue();
      set({ queue, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch moderation queue', isLoading: false });
    }
  },

  submitForModeration: async (payload) => {
    try {
      const created = await teacherApi.submitForModeration(payload);
      set((state) => ({
        queue: created ? [created, ...state.queue] : state.queue,
        error: null,
      }));
      return true;
    } catch (err: any) {
      set({ error: err.message || 'Failed to submit for moderation' });
      return false;
    }
  },

  reviewItem: async (itemId, status, reviewNotes) => {
    try {
      const updated = await teacherApi.reviewModerationItem(itemId, status, reviewNotes);
      set((state) => ({
        queue: state.queue.map((i) => (i.id === itemId ? { ...i, ...updated, status } : i)),
        error: null,
      }));
      return true;
    } catch (err: any) {
      set({ error: err.message || 'Failed to review item' });
      return false;
    }
  },
}));
