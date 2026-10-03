import { create } from "zustand";
import { devtools } from "zustand/middleware";
import axiosInstance from "@/lib/axios";

export interface CourseOption {
  id: string;
  title: string;
}

export interface ForumThread {
  id: string;
  title: string;
  body?: string;
  authorName?: string;
  replyCount?: number;
  postCount?: number;
  isPinned?: boolean;
  isLocked?: boolean;
  createdAt?: string;
}

export interface ForumPost {
  id: string;
  body: string;
  authorName?: string;
  createdAt?: string;
  isStaffReply?: boolean;
}

interface StudentDiscussionsState {
  courses: CourseOption[];
  selectedCourseId: string;
  threads: ForumThread[];
  posts: Record<string, ForumPost[]>;
  isLoadingCourses: boolean;
  isLoadingThreads: boolean;
  isLoadingPosts: boolean;
  isSubmitting: boolean;

  fetchCourses: () => Promise<void>;
  setSelectedCourseId: (id: string) => void;
  fetchThreads: (courseId?: string) => Promise<void>;
  fetchPosts: (courseId: string, threadId: string) => Promise<void>;
  createThread: (courseId: string, title: string, body: string) => Promise<boolean>;
  createPost: (courseId: string, threadId: string, body: string) => Promise<boolean>;
}

export const useStudentDiscussionsStore = create<StudentDiscussionsState>()(
  devtools((set, get) => ({
    courses: [],
    selectedCourseId: "",
    threads: [],
    posts: {},
    isLoadingCourses: false,
    isLoadingThreads: false,
    isLoadingPosts: false,
    isSubmitting: false,

    fetchCourses: async () => {
      set({ isLoadingCourses: true });
      try {
        const res = await axiosInstance.get<{ results?: CourseOption[] } | CourseOption[]>("/api/student/courses");
        const list = Array.isArray(res.data) ? res.data : res.data?.results || [];
        set({ courses: list, isLoadingCourses: false });
        if (list.length > 0 && !get().selectedCourseId) {
          get().setSelectedCourseId(list[0].id);
        }
      } catch {
        set({ courses: [], isLoadingCourses: false });
      }
    },

    setSelectedCourseId: (id: string) => {
      set({ selectedCourseId: id });
      if (id) {
        get().fetchThreads(id);
      }
    },

    fetchThreads: async (courseId?: string) => {
      const targetId = courseId || get().selectedCourseId;
      if (!targetId) return;
      set({ isLoadingThreads: true });
      try {
        const res = await axiosInstance.get<{ results?: ForumThread[] } | ForumThread[]>(
          `/api/student/courses/${targetId}/forums/threads`
        );
        const list = Array.isArray(res.data) ? res.data : res.data?.results || [];
        set({ threads: list, isLoadingThreads: false });
      } catch {
        set({ threads: [], isLoadingThreads: false });
      }
    },

    fetchPosts: async (courseId: string, threadId: string) => {
      if (!courseId || !threadId) return;
      set({ isLoadingPosts: true });
      try {
        const res = await axiosInstance.get<{ results?: ForumPost[] } | ForumPost[]>(
          `/api/student/courses/${courseId}/forums/threads/${threadId}/posts`
        );
        const items = Array.isArray(res.data) ? res.data : res.data?.results || [];
        set((state) => ({
          posts: { ...state.posts, [threadId]: items },
          isLoadingPosts: false,
        }));
      } catch {
        set((state) => ({
          posts: { ...state.posts, [threadId]: [] },
          isLoadingPosts: false,
        }));
      }
    },

    createThread: async (courseId: string, title: string, body: string) => {
      set({ isSubmitting: true });
      try {
        await axiosInstance.post(`/api/student/courses/${courseId}/forums/threads`, {
          title: title.trim(),
          body: body.trim(),
        });
        await get().fetchThreads(courseId);
        set({ isSubmitting: false });
        return true;
      } catch (err) {
        console.error("Failed to create thread:", err);
        set({ isSubmitting: false });
        return false;
      }
    },

    createPost: async (courseId: string, threadId: string, body: string) => {
      set({ isSubmitting: true });
      try {
        await axiosInstance.post(
          `/api/student/courses/${courseId}/forums/threads/${threadId}/posts`,
          { body: body.trim() }
        );
        await get().fetchPosts(courseId, threadId);
        set({ isSubmitting: false });
        return true;
      } catch (err) {
        console.error("Failed to create post:", err);
        set({ isSubmitting: false });
        return false;
      }
    },
  }))
);
