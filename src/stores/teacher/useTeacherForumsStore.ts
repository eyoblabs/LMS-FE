import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import { ForumPostItem, ForumThreadPayload, ForumThreadSummary } from '@/types/teacher';

interface TeacherForumsState {
  threads: ForumThreadSummary[];
  threadsCount: number;
  activeThread: ForumThreadSummary | null;
  posts: ForumPostItem[];
  postsCount: number;
  isLoadingThreads: boolean;
  isLoadingThread: boolean;
  isSubmitting: boolean;
  error: string | null;
  fetchThreads: (courseId: string) => Promise<void>;
  createThread: (
    courseId: string,
    payload: ForumThreadPayload
  ) => Promise<ForumThreadSummary | null>;
  fetchThreadDetail: (courseId: string, threadId: string) => Promise<void>;
  updateThreadTitle: (courseId: string, threadId: string, title: string) => Promise<boolean>;
  deleteThread: (courseId: string, threadId: string) => Promise<boolean>;
  togglePin: (courseId: string, thread: ForumThreadSummary) => Promise<void>;
  lockThread: (courseId: string, threadId: string) => Promise<void>;
  createReply: (courseId: string, threadId: string, body: string) => Promise<boolean>;
  editReply: (courseId: string, threadId: string, postId: string, body: string) => Promise<boolean>;
  deleteReply: (courseId: string, threadId: string, postId: string) => Promise<boolean>;
  clearActiveThread: () => void;
}

const applyThreadUpdate = (
  threads: ForumThreadSummary[],
  updated: ForumThreadSummary
): ForumThreadSummary[] => {
  // Keep the backend's pinned-first ordering intact after in-place updates.
  const rest = threads.filter((t) => t.id !== updated.id);
  return updated.isPinned ? [updated, ...rest] : [...rest, updated];
};

export const useTeacherForumsStore = create<TeacherForumsState>()(
  devtools((set) => ({
    threads: [],
    threadsCount: 0,
    activeThread: null,
    posts: [],
    postsCount: 0,
    isLoadingThreads: false,
    isLoadingThread: false,
    isSubmitting: false,
    error: null,

    fetchThreads: async (courseId) => {
      if (!courseId) {
        set({ threads: [], threadsCount: 0 });
        return;
      }
      set({ isLoadingThreads: true, error: null });
      try {
        const res = await axiosInstance.get<{ count?: number; results?: ForumThreadSummary[] }>(
          `/api/teacher/courses/${courseId}/forums/threads`,
          { params: { page_size: 50 } }
        );
        set({
          threads: Array.isArray(res.data?.results) ? res.data.results : [],
          threadsCount: res.data?.count ?? 0,
          isLoadingThreads: false,
        });
      } catch (err: unknown) {
        set({ error: 'Failed to fetch forum threads', isLoadingThreads: false });
        notifyError(err, 'Failed to load forum discussions. Please try again.');
      }
    },

    createThread: async (courseId, payload) => {
      set({ isSubmitting: true, error: null });
      try {
        const res = await axiosInstance.post<ForumThreadSummary>(
          `/api/teacher/courses/${courseId}/forums/threads`,
          payload
        );
        const created = res.data;
        set((state) => ({
          threads: created ? applyThreadUpdate(state.threads, created) : state.threads,
          threadsCount: created ? Math.max(state.threadsCount + 1, state.threads.length + 1) : state.threadsCount,
          isSubmitting: false,
        }));
        notifySuccess('Discussion posted.');
        return created;
      } catch (err: unknown) {
        set({ error: 'Failed to create thread', isSubmitting: false });
        notifyError(err, 'Failed to post the discussion. Please try again.');
        return null;
      }
    },

    fetchThreadDetail: async (courseId, threadId) => {
      set({ isLoadingThread: true, error: null });
      try {
        interface ThreadDetailResponse extends ForumThreadSummary {
          posts?: { count?: number; results?: ForumPostItem[] };
        }
        const res = await axiosInstance.get<ThreadDetailResponse>(
          `/api/teacher/courses/${courseId}/forums/threads/${threadId}`
        );
        set({
          activeThread: res.data ?? null,
          posts: res.data?.posts?.results || [],
          postsCount: res.data?.posts?.count ?? 0,
          isLoadingThread: false,
        });
      } catch (err: unknown) {
        set({ error: 'Failed to fetch thread', isLoadingThread: false });
        notifyError(err, 'Failed to open the discussion. Please try again.');
      }
    },

    updateThreadTitle: async (courseId, threadId, title) => {
      set({ isSubmitting: true, error: null });
      try {
        const res = await axiosInstance.patch<ForumThreadSummary>(
          `/api/teacher/courses/${courseId}/forums/threads/${threadId}`,
          { title }
        );
        const updated = res.data;
        set((state) => ({
          threads: applyThreadUpdate(state.threads, updated),
          activeThread:
            state.activeThread?.id === threadId ? { ...state.activeThread, title: updated.title } : state.activeThread,
          isSubmitting: false,
        }));
        notifySuccess('Thread renamed.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to rename thread', isSubmitting: false });
        notifyError(err, 'Only the thread author can rename it.');
        return false;
      }
    },

    deleteThread: async (courseId, threadId) => {
      set({ isSubmitting: true, error: null });
      try {
        await axiosInstance.delete(`/api/teacher/courses/${courseId}/forums/threads/${threadId}`);
        set((state) => ({
          threads: state.threads.filter((t) => t.id !== threadId),
          threadsCount: Math.max(0, state.threadsCount - 1),
          activeThread: state.activeThread?.id === threadId ? null : state.activeThread,
          isSubmitting: false,
        }));
        notifySuccess('Thread deleted.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to delete thread', isSubmitting: false });
        notifyError(err, 'Failed to delete the thread. Please try again.');
        return false;
      }
    },

    togglePin: async (courseId, thread) => {
      const action = thread.isPinned ? 'unpin' : 'pin';
      try {
        const res = await axiosInstance.post<ForumThreadSummary>(
          `/api/teacher/courses/${courseId}/forums/threads/${thread.id}/${action}`
        );
        const updated = res.data;
        set((state) => ({ threads: applyThreadUpdate(state.threads, updated), error: null }));
        notifySuccess(updated.isPinned ? 'Thread pinned to the top.' : 'Thread unpinned.');
      } catch (err: unknown) {
        set({ error: `Failed to ${action} thread` });
        notifyError(err, `Couldn't ${action} the thread. Please try again.`);
      }
    },

    lockThread: async (courseId, threadId) => {
      try {
        const res = await axiosInstance.post<ForumThreadSummary>(
          `/api/teacher/courses/${courseId}/forums/threads/${threadId}/lock`
        );
        const updated = res.data;
        set((state) => ({
          threads: applyThreadUpdate(state.threads, updated),
          activeThread:
            state.activeThread?.id === threadId ? { ...state.activeThread, isLocked: true } : state.activeThread,
          error: null,
        }));
        notifySuccess('Thread locked. No new replies can be added.');
      } catch (err: unknown) {
        set({ error: 'Failed to lock thread' });
        notifyError(err, "Couldn't lock the thread. Please try again.");
      }
    },

    createReply: async (courseId, threadId, body) => {
      set({ isSubmitting: true, error: null });
      try {
        const res = await axiosInstance.post<ForumPostItem>(
          `/api/teacher/courses/${courseId}/forums/threads/${threadId}/posts`,
          { body }
        );
        set((state) => ({
          posts: [...state.posts, res.data],
          postsCount: state.postsCount + 1,
          activeThread:
            state.activeThread?.id === threadId
              ? { ...state.activeThread, postCount: state.postsCount + 1 }
              : state.activeThread,
          isSubmitting: false,
        }));
        notifySuccess('Reply posted.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to post reply', isSubmitting: false });
        notifyError(err, 'Failed to post your reply. Please try again.');
        return false;
      }
    },

    editReply: async (courseId, threadId, postId, body) => {
      set({ isSubmitting: true, error: null });
      try {
        const res = await axiosInstance.patch<ForumPostItem>(
          `/api/teacher/courses/${courseId}/forums/threads/${threadId}/posts/${postId}`,
          { body }
        );
        set((state) => ({
          posts: state.posts.map((p) => (p.id === postId ? res.data : p)),
          isSubmitting: false,
        }));
        notifySuccess('Reply updated.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to update reply', isSubmitting: false });
        notifyError(err, 'Only your own replies can be edited.');
        return false;
      }
    },

    deleteReply: async (courseId, threadId, postId) => {
      set({ isSubmitting: true, error: null });
      try {
        await axiosInstance.delete(
          `/api/teacher/courses/${courseId}/forums/threads/${threadId}/posts/${postId}`
        );
        set((state) => ({
          posts: state.posts.filter((p) => p.id !== postId),
          postsCount: Math.max(0, state.postsCount - 1),
          activeThread:
            state.activeThread?.id === threadId && state.activeThread.postCount > 0
              ? { ...state.activeThread, postCount: state.activeThread.postCount - 1 }
              : state.activeThread,
          isSubmitting: false,
        }));
        notifySuccess('Reply removed.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to delete reply', isSubmitting: false });
        notifyError(err, "Couldn't remove the reply. Please try again.");
        return false;
      }
    },

    clearActiveThread: () => {
      set({ activeThread: null, posts: [], postsCount: 0 });
    },
  }))
);
