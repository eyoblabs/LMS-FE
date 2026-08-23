import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { StudentCourse, StudentLesson } from '@/types/student';
import axiosInstance from '@/lib/axios';

interface StudentCoursesState {
  courses: StudentCourse[];
  activeLessons: Record<string, StudentLesson[]>;
  isLoading: boolean;
  error: string | null;
  fetchEnrolledCourses: () => Promise<void>;
  fetchCourseLessons: (courseId: string) => Promise<void>;
  markLessonComplete: (courseId: string, lessonId: string) => Promise<void>;
}

export const useStudentCoursesStore = create<StudentCoursesState>()(
  devtools((set, get) => ({
    courses: [],
    activeLessons: {},
    isLoading: false,
    error: null,

    fetchEnrolledCourses: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<StudentCourse[]>('/api/student/courses');
        set({ courses: Array.isArray(res.data) ? res.data : [], isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch courses';
        set({ error: message, isLoading: false });
      }
    },

    fetchCourseLessons: async (courseId: string) => {
      try {
        const res = await axiosInstance.get<StudentLesson[]>(`/api/student/courses/${courseId}/lessons`);
        set((state) => ({
          activeLessons: {
            ...state.activeLessons,
            [courseId]: Array.isArray(res.data) ? res.data : [],
          },
        }));
      } catch (err: unknown) {
        console.error('Failed to fetch course lessons:', err);
      }
    },

    markLessonComplete: async (courseId: string, lessonId: string) => {
      try {
        await axiosInstance.post(`/api/student/courses/${courseId}/lessons/${lessonId}/complete`);
        const currentLessons = get().activeLessons[courseId] || [];
        set((state) => ({
          activeLessons: {
            ...state.activeLessons,
            [courseId]: currentLessons.map((l) =>
              l.id === lessonId ? { ...l, isCompleted: true } : l
            ),
          },
        }));
      } catch (err: unknown) {
        console.error('Failed to mark lesson complete:', err);
      }
    },
  }))
);
