import { create } from 'zustand';
import { LiveClass } from '@/types/teacher';
import { teacherApi, LiveClassPayload, TeacherJoinToken } from '@/lib/api/teacherApi';

interface TeacherLiveClassesState {
  liveClasses: LiveClass[];
  joinToken: TeacherJoinToken | null;
  isLoading: boolean;
  isJoining: boolean;
  error: string | null;
  fetchLiveClasses: () => Promise<void>;
  createLiveClass: (payload: LiveClassPayload) => Promise<LiveClass | null>;
  fetchJoinToken: (sessionId: string) => Promise<TeacherJoinToken | null>;
  clearJoinToken: () => void;
}

export const useTeacherLiveClassesStore = create<TeacherLiveClassesState>((set) => ({
  liveClasses: [],
  joinToken: null,
  isLoading: false,
  isJoining: false,
  error: null,

  fetchLiveClasses: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await teacherApi.getLiveClasses();
      set({ liveClasses: data.results || [], isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch live classes', isLoading: false });
    }
  },

  createLiveClass: async (payload) => {
    try {
      const created = await teacherApi.createLiveClass(payload);
      set((state) => ({
        liveClasses: created ? [created, ...state.liveClasses] : state.liveClasses,
        error: null,
      }));
      return created;
    } catch (err: any) {
      set({ error: err.message || 'Failed to create live class' });
      return null;
    }
  },

  fetchJoinToken: async (sessionId) => {
    set({ isJoining: true, error: null });
    try {
      const token = await teacherApi.getLiveClassJoinToken(sessionId);
      set({ joinToken: token, isJoining: false });
      return token;
    } catch (err: any) {
      set({ error: err.message || 'Failed to get join token', isJoining: false });
      return null;
    }
  },

  clearJoinToken: () => {
    set({ joinToken: null });
  },
}));
