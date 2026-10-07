import { create } from "zustand";
import { devtools } from "zustand/middleware";
import {
  StudentAcademicSummary,
  StudentAttendanceRecord,
  CourseProgressItem,
} from "@/types/student";
import axiosInstance from "@/lib/axios";

interface StudentProgressState {
  summary: StudentAcademicSummary | null;
  attendance: StudentAttendanceRecord[];
  courseProgressList: CourseProgressItem[];
  isLoading: boolean;
  error: string | null;
  fetchAcademicSummary: () => Promise<void>;
  fetchAttendanceRecords: () => Promise<void>;
  fetchCourseProgress: () => Promise<void>;
}

export const useStudentProgressStore = create<StudentProgressState>()(
  devtools((set) => ({
    summary: null,
    attendance: [],
    courseProgressList: [],
    isLoading: false,
    error: null,

    fetchAcademicSummary: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<StudentAcademicSummary>("/api/student/progress/summary");
        set({ summary: res.data, isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Failed to fetch academic summary";
        set({ error: message, isLoading: false });
      }
    },

    fetchAttendanceRecords: async () => {
      try {
        const res = await axiosInstance.get<StudentAttendanceRecord[]>("/api/student/attendance");
        set({ attendance: Array.isArray(res.data) ? res.data : [] });
      } catch (err: unknown) {
        console.error("Failed to fetch attendance records:", err);
      }
    },

    fetchCourseProgress: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<CourseProgressItem[]>("/api/student/progress/courses");
        set({
          courseProgressList: Array.isArray(res.data) ? res.data : [],
          isLoading: false,
        });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Failed to fetch course progress";
        set({ error: message, courseProgressList: [], isLoading: false });
      }
    },
  }))
);
