import { create } from 'zustand';
import { teacherApi, CounselingMessage } from '@/lib/api/teacherApi';

interface TeacherCounselingState {
  messages: CounselingMessage[];
  isLoading: boolean;
  error: string | null;
  fetchInbox: () => Promise<void>;
  sendMessage: (spiritualFatherId: number, content: string) => Promise<boolean>;
}

export const useTeacherCounselingStore = create<TeacherCounselingState>((set) => ({
  messages: [],
  isLoading: false,
  error: null,

  fetchInbox: async () => {
    set({ isLoading: true, error: null });
    try {
      const messages = await teacherApi.getCounselingInbox();
      set({ messages, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch counseling inbox', isLoading: false });
    }
  },

  sendMessage: async (spiritualFatherId, content) => {
    try {
      const created = await teacherApi.sendCounselingMessage(spiritualFatherId, content);
      set((state) => ({
        messages: created ? [created, ...state.messages] : state.messages,
        error: null,
      }));
      return true;
    } catch (err: any) {
      set({ error: err.message || 'Failed to send message' });
      return false;
    }
  },
}));
