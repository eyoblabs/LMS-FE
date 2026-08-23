import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import { ModerationItem, ModerationPayload } from '@/types/teacher';

interface TeacherModerationState {
  queue: ModerationItem[];
  isLoading: boolean;
  error: string | null;
  fetchQueue: () => Promise<void>;
  submitForModeration: (payload: ModerationPayload) => Promise<boolean>;
  reviewItem: (itemId: string, status: 'approved' | 'rejected', reviewNotes?: string) => Promise<boolean>;
}

export const useTeacherModerationStore = create<TeacherModerationState>()(
  devtools((set) => ({
    queue: [],
    isLoading: false,
    error: null,

    fetchQueue: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<ModerationItem[]>('/api/teacher/moderation');
        set({ queue: Array.isArray(res.data) ? res.data : [], isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch moderation queue';
        set({ error: message, isLoading: false });
      }
    },

    submitForModeration: async (payload) => {
      try {
        const res = await axiosInstance.post<ModerationItem>('/api/teacher/moderation', payload);
        const created = res.data;
        set((state) => ({
          queue: created ? [created, ...state.queue] : state.queue,
          error: null,
        }));
        notifySuccess('Submitted for review.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to submit for moderation' });
        notifyError(err, 'Failed to submit for review. Please try again.');
        return false;
      }
    },

    reviewItem: async (itemId, status, reviewNotes) => {
      try {
        const res = await axiosInstance.post(`/api/teacher/moderation/${itemId}/review`, {
          status,
          review_notes: reviewNotes,
        });
        set((state) => ({
          queue: state.queue.map((i) => (i.id === itemId ? { ...i, ...(res.data as object), status } : i)),
          error: null,
        }));
        notifySuccess(status === 'approved' ? 'Item approved.' : 'Item rejected.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to review item' });
        notifyError(err, 'Failed to save the review decision. Please try again.');
        return false;
      }
    },
  }))
);
