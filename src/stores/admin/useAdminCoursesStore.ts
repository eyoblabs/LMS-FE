import { create } from "zustand";
import axiosInstance from "@/lib/axios";
import { AdminCourse, CourseOversightStats, CourseStatus, CourseType } from "@/types/admin/courses";

interface AdminCoursesState {
  courses: AdminCourse[];
  stats: CourseOversightStats | null;
  total: number;
  isLoading: boolean;
  isActionLoading: boolean;
  error: string | null;

  // Filters & Controls
  searchQuery: string;
  statusFilter: CourseStatus | "All";
  categoryFilter: string;
  courseTypeFilter: CourseType | "All";
  sortBy: "newest" | "oldest" | "title" | "students" | "lessons";
  viewMode: "table" | "grid";

  // Selected & Drawer
  selectedCourse: AdminCourse | null;
  isDrawerOpen: boolean;

  // Confirmation Modals
  activeModal: {
    type: "publish" | "unpublish" | "archive" | "restore" | "approve" | "assignGemgami" | null;
    course: AdminCourse | null;
  };

  // Actions
  fetchCourses: () => Promise<void>;
  fetchCourseDetail: (courseId: string) => Promise<void>;
  publishCourse: (courseId: string) => Promise<boolean>;
  unpublishCourse: (courseId: string) => Promise<boolean>;
  archiveCourse: (courseId: string) => Promise<boolean>;
  restoreCourse: (courseId: string) => Promise<boolean>;
  approveCourse: (courseId: string) => Promise<boolean>;

  openDrawer: (course: AdminCourse) => void;
  closeDrawer: () => void;
  openModal: (
    type: "publish" | "unpublish" | "archive" | "restore" | "approve" | "assignGemgami",
    course: AdminCourse
  ) => void;
  closeModal: () => void;

  setSearchQuery: (query: string) => void;
  setStatusFilter: (status: CourseStatus | "All") => void;
  setCategoryFilter: (category: string) => void;
  setCourseTypeFilter: (type: CourseType | "All") => void;
  setSortBy: (sort: "newest" | "oldest" | "title" | "students" | "lessons") => void;
  setViewMode: (mode: "table" | "grid") => void;
}

export const useAdminCoursesStore = create<AdminCoursesState>((set, get) => ({
  courses: [],
  stats: null,
  total: 0,
  isLoading: true,
  isActionLoading: false,
  error: null,

  searchQuery: "",
  statusFilter: "All",
  categoryFilter: "All",
  courseTypeFilter: "All",
  sortBy: "newest",
  viewMode: "table",

  selectedCourse: null,
  isDrawerOpen: false,
  activeModal: { type: null, course: null },

  fetchCourses: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await axiosInstance.get<{
        courses: AdminCourse[];
        stats: CourseOversightStats;
        total: number;
      }>("/api/admin/courses");

      set({
        courses: res.data.courses || [],
        stats: res.data.stats || null,
        total: res.data.total || 0,
        isLoading: false,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to load courses";
      set({ error: msg, isLoading: false });
    }
  },

  fetchCourseDetail: async (courseId: string) => {
    try {
      const res = await axiosInstance.get<{ course: AdminCourse }>(`/api/admin/courses/${courseId}`);
      if (res.data.course) {
        set((state) => ({
          selectedCourse: res.data.course,
          courses: state.courses.map((c) => (c.id === courseId ? res.data.course : c)),
        }));
      }
    } catch (err: unknown) {
      console.error("Failed to fetch course detail:", err);
    }
  },

  publishCourse: async (courseId: string) => {
    set({ isActionLoading: true });
    try {
      await axiosInstance.post(`/api/admin/courses/${courseId}/publish`);
      await get().fetchCourses();
      if (get().selectedCourse?.id === courseId) {
        await get().fetchCourseDetail(courseId);
      }
      set({ isActionLoading: false });
      return true;
    } catch (err: unknown) {
      console.error("Failed to publish course:", err);
      set({ isActionLoading: false });
      return false;
    }
  },

  unpublishCourse: async (courseId: string) => {
    set({ isActionLoading: true });
    try {
      await axiosInstance.post(`/api/admin/courses/${courseId}/unpublish`);
      await get().fetchCourses();
      if (get().selectedCourse?.id === courseId) {
        await get().fetchCourseDetail(courseId);
      }
      set({ isActionLoading: false });
      return true;
    } catch (err: unknown) {
      console.error("Failed to unpublish course:", err);
      set({ isActionLoading: false });
      return false;
    }
  },

  archiveCourse: async (courseId: string) => {
    set({ isActionLoading: true });
    try {
      await axiosInstance.post(`/api/admin/courses/${courseId}/archive`);
      await get().fetchCourses();
      if (get().selectedCourse?.id === courseId) {
        await get().fetchCourseDetail(courseId);
      }
      set({ isActionLoading: false });
      return true;
    } catch (err: unknown) {
      console.error("Failed to archive course:", err);
      set({ isActionLoading: false });
      return false;
    }
  },

  restoreCourse: async (courseId: string) => {
    set({ isActionLoading: true });
    try {
      await axiosInstance.post(`/api/admin/courses/${courseId}/restore`);
      await get().fetchCourses();
      if (get().selectedCourse?.id === courseId) {
        await get().fetchCourseDetail(courseId);
      }
      set({ isActionLoading: false });
      return true;
    } catch (err: unknown) {
      console.error("Failed to restore course:", err);
      set({ isActionLoading: false });
      return false;
    }
  },

  approveCourse: async (courseId: string) => {
    set({ isActionLoading: true });
    try {
      await axiosInstance.post(`/api/admin/courses/${courseId}/approve`);
      await get().fetchCourses();
      if (get().selectedCourse?.id === courseId) {
        await get().fetchCourseDetail(courseId);
      }
      set({ isActionLoading: false });
      return true;
    } catch (err: unknown) {
      console.error("Failed to approve course:", err);
      set({ isActionLoading: false });
      return false;
    }
  },

  openDrawer: (course) => {
    set({ selectedCourse: course, isDrawerOpen: true });
    get().fetchCourseDetail(course.id);
  },

  closeDrawer: () => set({ isDrawerOpen: false }),

  openModal: (type, course) => set({ activeModal: { type, course } }),
  closeModal: () => set({ activeModal: { type: null, course: null } }),

  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  setCategoryFilter: (categoryFilter) => set({ categoryFilter }),
  setCourseTypeFilter: (courseTypeFilter) => set({ courseTypeFilter }),
  setSortBy: (sortBy) => set({ sortBy }),
  setViewMode: (viewMode) => set({ viewMode }),
}));
