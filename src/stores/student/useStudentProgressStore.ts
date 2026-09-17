import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import {
  StudentAcademicSummary,
  StudentAttendanceRecord,
  CourseProgressItem,
} from '@/types/student';
import axiosInstance from '@/lib/axios';

const DEFAULT_COURSE_PROGRESS: CourseProgressItem[] = [
  {
    id: 'prog-1',
    courseId: 'geez-language',
    number: 1,
    title: "Ge'ez Language",
    completionPercent: 68,
    gradeAverage: 'B+',
    courseHref: '/dashboard/courses/geez-language',
  },
  {
    id: 'prog-2',
    courseId: 'church-history',
    number: 2,
    title: 'Church History',
    completionPercent: 82,
    gradeAverage: 'A-',
    courseHref: '/dashboard/courses/church-history',
  },
  {
    id: 'prog-3',
    courseId: 'zema-foundations',
    number: 3,
    title: 'Zema Foundations',
    completionPercent: 41,
    attendancePercent: 94,
    courseHref: '/dashboard/courses/zema-foundations',
  },
];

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
    courseProgressList: DEFAULT_COURSE_PROGRESS,
    isLoading: false,
    error: null,

    fetchAcademicSummary: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<StudentAcademicSummary>('/api/student/progress/summary');
        set({ summary: res.data, isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch academic summary';
        set({ error: message, isLoading: false });
      }
    },

    fetchAttendanceRecords: async () => {
      try {
        const res = await axiosInstance.get<StudentAttendanceRecord[]>('/api/student/attendance');
        set({ attendance: Array.isArray(res.data) ? res.data : [] });
      } catch (err: unknown) {
        console.error('Failed to fetch attendance records:', err);
      }
    },

    fetchCourseProgress: async () => {
      try {
        const res = await axiosInstance.get<CourseProgressItem[]>('/api/student/progress/courses');
        if (Array.isArray(res.data) && res.data.length > 0) {
          set({ courseProgressList: res.data });
        }
      } catch {
        // retain default mock matching Figma
      }
    },
  }))
);
