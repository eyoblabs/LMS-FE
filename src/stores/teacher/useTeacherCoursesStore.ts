import { create } from 'zustand';
import { Course } from '@/types/teacher';
import { teacherApi, TeacherCourseDetail, TeacherLesson, CoursePayload, LessonPayload } from '@/lib/api/teacherApi';

interface TeacherCoursesState {
  courses: Course[];
  courseDetail: TeacherCourseDetail | null;
  lessons: TeacherLesson[];
  isLoading: boolean;
  isDetailLoading: boolean;
  error: string | null;
  fetchCourses: () => Promise<void>;
  createCourse: (payload: CoursePayload) => Promise<Course | null>;
  fetchCourseDetail: (courseId: string) => Promise<TeacherCourseDetail | null>;
  updateCourse: (courseId: string, payload: Partial<CoursePayload>) => Promise<Course | null>;
  deleteCourse: (courseId: string) => Promise<void>;
  publishCourse: (courseId: string) => Promise<void>;
  unpublishCourse: (courseId: string) => Promise<void>;
  createLesson: (courseId: string, payload: LessonPayload) => Promise<TeacherLesson | null>;
  updateLesson: (courseId: string, lessonId: string, payload: Partial<LessonPayload>) => Promise<void>;
  deleteLesson: (courseId: string, lessonId: string) => Promise<void>;
  reorderLessons: (courseId: string, lessonIds: string[]) => Promise<void>;
  resetDetail: () => void;
}

export const useTeacherCoursesStore = create<TeacherCoursesState>((set, get) => ({
  courses: [],
  courseDetail: null,
  lessons: [],
  isLoading: false,
  isDetailLoading: false,
  error: null,

  fetchCourses: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await teacherApi.getCourses();
      set({ courses: data.results || [], isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch courses', isLoading: false });
    }
  },

  createCourse: async (payload) => {
    try {
      const created = await teacherApi.createCourse(payload);
      set((state) => ({ courses: [created, ...state.courses], error: null }));
      return created;
    } catch (err: any) {
      set({ error: err.message || 'Failed to create course' });
      return null;
    }
  },

  fetchCourseDetail: async (courseId) => {
    set({ isDetailLoading: true, error: null });
    try {
      const detail = await teacherApi.getCourseDetail(courseId);
      set({
        courseDetail: detail,
        lessons: detail.lessons || [],
        isDetailLoading: false,
      });
      return detail;
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch course', isDetailLoading: false });
      return null;
    }
  },

  updateCourse: async (courseId, payload) => {
    try {
      const updated = await teacherApi.updateCourse(courseId, payload);
      set((state) => ({
        courses: state.courses.map((c) => (c.id === courseId ? updated : c)),
        courseDetail: state.courseDetail && state.courseDetail.id === courseId
          ? { ...state.courseDetail, ...updated, lessons: state.courseDetail.lessons }
          : state.courseDetail,
        error: null,
      }));
      return updated;
    } catch (err: any) {
      set({ error: err.message || 'Failed to update course' });
      return null;
    }
  },

  deleteCourse: async (courseId) => {
    try {
      await teacherApi.deleteCourse(courseId);
      set((state) => ({
        courses: state.courses.filter((c) => c.id !== courseId),
        courseDetail: state.courseDetail?.id === courseId ? null : state.courseDetail,
        error: null,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to delete course' });
    }
  },

  publishCourse: async (courseId) => {
    try {
      await teacherApi.publishCourse(courseId);
      set((state) => ({
        courses: state.courses.map((c) => (c.id === courseId ? { ...c, status: 'Published' } : c)),
        error: null,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to publish course' });
    }
  },

  unpublishCourse: async (courseId) => {
    try {
      await teacherApi.unpublishCourse(courseId);
      set((state) => ({
        courses: state.courses.map((c) => (c.id === courseId ? { ...c, status: 'Draft' } : c)),
        error: null,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to unpublish course' });
    }
  },

  createLesson: async (courseId, payload) => {
    try {
      const created = await teacherApi.createLesson(courseId, payload);
      set((state) => ({
        lessons: [...state.lessons, created],
        error: null,
      }));
      return created;
    } catch (err: any) {
      set({ error: err.message || 'Failed to create lesson' });
      return null;
    }
  },

  updateLesson: async (courseId, lessonId, payload) => {
    try {
      const updated = await teacherApi.updateLesson(courseId, lessonId, payload);
      set((state) => ({
        lessons: state.lessons.map((l) => (l.id === lessonId ? { ...l, ...updated } : l)),
        error: null,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to update lesson' });
    }
  },

  deleteLesson: async (courseId, lessonId) => {
    try {
      await teacherApi.deleteLesson(courseId, lessonId);
      set((state) => ({
        lessons: state.lessons.filter((l) => l.id !== lessonId),
        error: null,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to delete lesson' });
    }
  },

  reorderLessons: async (courseId, lessonIds) => {
    try {
      await teacherApi.reorderLessons(courseId, lessonIds);
      set((state) => ({
        lessons: [...lessonIds]
          .map((id) => state.lessons.find((l) => l.id === id))
          .filter((l): l is TeacherLesson => !!l),
        error: null,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to reorder lessons' });
    }
  },

  resetDetail: () => {
    set({ courseDetail: null, lessons: [], isDetailLoading: false });
  },
}));
