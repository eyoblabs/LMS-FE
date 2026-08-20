import { create } from 'zustand';

/**
 * @deprecated Use useTeacherMessagingStore instead.
 * This store is kept for backward compatibility only.
 */
interface TeacherCounselingState {
  messages: never[];
  isLoading: boolean;
  error: string | null;
  fetchInbox: () => Promise<void>;
  sendMessage: (spiritualFatherId: number, content: string) => Promise<boolean>;
}

export const useTeacherCounselingStore = create<TeacherCounselingState>(() => ({
  messages: [],
  isLoading: false,
  error: null,
  fetchInbox: async () => {},
  sendMessage: async () => false,
}));
