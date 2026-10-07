import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import {
  LiveClass,
  LiveClassPayload,
  TeacherJoinToken,
  PaginatedResponse,
} from '@/types/teacher';

interface TeacherLiveClassesState {
  liveClasses: LiveClass[];
  joinToken: TeacherJoinToken | null;
  isLoading: boolean;
  isJoining: boolean;
  error: string | null;
  fetchLiveClasses: () => Promise<void>;
  createLiveClass: (payload: LiveClassPayload) => Promise<LiveClass | null>;
  deleteLiveClass: (sessionId: string) => Promise<boolean>;
  fetchJoinToken: (sessionId: string) => Promise<TeacherJoinToken | null>;
  generateLiveKitToken: (
    roomName: string,
    identity: string,
    name?: string,
    isTeacher?: boolean
  ) => Promise<TeacherJoinToken | null>;
  clearJoinToken: () => void;
}

export const useTeacherLiveClassesStore = create<TeacherLiveClassesState>()(
  devtools((set) => ({
    liveClasses: [],
    joinToken: null,
    isLoading: false,
    isJoining: false,
    error: null,

    fetchLiveClasses: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<PaginatedResponse<LiveClass>>('/api/teacher/live-classes');
        // Defensive: drop duplicate session ids before they reach the UI.
        const results = res.data?.results || [];
        const uniqueResults = Array.from(new Map(results.map((s) => [s.id, s])).values());
        set({ liveClasses: uniqueResults, isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch live classes';
        set({ error: message, isLoading: false });
      }
    },

    createLiveClass: async (payload) => {
      try {
        const res = await axiosInstance.post<LiveClass>('/api/teacher/live-classes', payload);
        const created = res.data;
        set((state) => ({
          liveClasses: created
            ? [created, ...state.liveClasses.filter((c) => c.id !== created.id)]
            : state.liveClasses,
          error: null,
        }));
        notifySuccess('Live class scheduled.');
        return created;
      } catch (err: unknown) {
        set({ error: 'Failed to create live class' });
        notifyError(err, 'Failed to schedule the live class. Please try again.');
        return null;
      }
    },

    fetchJoinToken: async (sessionId) => {
      set({ isJoining: true, error: null });
      try {
        const res = await axiosInstance.get<TeacherJoinToken>(`/api/teacher/live-classes/${sessionId}/join-token`);
        const token = res.data;
        set({ joinToken: token, isJoining: false });
        return token;
      } catch (err: unknown) {
        set({ error: 'Failed to get join token', isJoining: false });
        notifyError(err, "Couldn't join the class right now. Please try again.");
        return null;
      }
    },

    deleteLiveClass: async (sessionId) => {
      try {
        await axiosInstance.delete(`/api/teacher/live-classes/${sessionId}`);
        set((state) => ({
          liveClasses: state.liveClasses.filter((c) => c.id !== sessionId),
          error: null,
        }));
        notifySuccess('Live class deleted.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to delete live class' });
        notifyError(err, 'Failed to delete the live class. Please try again.');
        return false;
      }
    },

    generateLiveKitToken: async (roomName, identity, name, isTeacher = true) => {
      try {
        const res = await axiosInstance.post<TeacherJoinToken>('/api/livekit/token', {
          roomName,
          identity,
          name,
          isTeacher,
        });
        return res.data ?? null;
      } catch {
        return null;
      }
    },

    clearJoinToken: () => {
      set({ joinToken: null });
    },
  }))
);
