import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { toast } from 'sonner';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import {
  Course,
  TeacherCourseDetail,
  TeacherLesson,
  CoursePayload,
  LessonPayload,
  PaginatedResponse,
} from '@/types/teacher';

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
  submitCourseForReview: (courseId: string) => Promise<boolean>;
  archiveCourse: (courseId: string) => Promise<void>;
  restoreCourse: (courseId: string) => Promise<void>;
  createLesson: (courseId: string, payload: LessonPayload) => Promise<TeacherLesson | null>;
  updateLesson: (courseId: string, lessonId: string, payload: Partial<LessonPayload>) => Promise<void>;
  deleteLesson: (courseId: string, lessonId: string) => Promise<void>;
  reorderLessons: (courseId: string, lessonIds: string[]) => Promise<void>;
  uploadLessonContent: (
    courseId: string,
    lessonId: string,
    file: File,
    onProgress?: (percent: number) => void
  ) => Promise<void>;
  uploadThumbnail: (courseId: string, file: File) => Promise<string | null>;
  uploadCourseMaterial: (
    courseId: string,
    file: File,
    kind?: "manuscript" | "recording" | "notes" | "other"
  ) => Promise<boolean>;
  resetDetail: () => void;
}

export const useTeacherCoursesStore = create<TeacherCoursesState>()(
  devtools((set) => ({
    courses: [],
    courseDetail: null,
    lessons: [],
    isLoading: false,
    isDetailLoading: false,
    error: null,

    fetchCourses: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<PaginatedResponse<Course>>('/api/teacher/courses');
        set({ courses: res.data?.results || [], isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch courses';
        set({ error: message, isLoading: false });
      }
    },

    createCourse: async (payload) => {
      try {
        const res = await axiosInstance.post<Course>('/api/teacher/courses', payload);
        const created = res.data;
        set((state) => ({ courses: [created, ...state.courses], error: null }));
        notifySuccess('Course created as a draft.');
        return created;
      } catch (err: unknown) {
        set({ error: 'Failed to create course' });
        notifyError(err, 'Failed to create the course. Please try again.');
        return null;
      }
    },

    fetchCourseDetail: async (courseId) => {
      set({ isDetailLoading: true, error: null });
      try {
        const res = await axiosInstance.get<TeacherCourseDetail>(`/api/teacher/courses/${courseId}`);
        const detail = res.data;
        set({
          courseDetail: detail,
          lessons: detail?.lessons || [],
          isDetailLoading: false,
        });
        return detail;
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch course';
        set({ error: message, isDetailLoading: false });
        return null;
      }
    },

    updateCourse: async (courseId, payload) => {
      try {
        const res = await axiosInstance.patch<Course>(`/api/teacher/courses/${courseId}`, payload);
        const updated = res.data;
        set((state) => ({
          courses: state.courses.map((c) => (c.id === courseId ? updated : c)),
          courseDetail: state.courseDetail && state.courseDetail.id === courseId
            ? { ...state.courseDetail, ...updated, lessons: state.courseDetail.lessons }
            : state.courseDetail,
          error: null,
        }));
        notifySuccess('Course updated.');
        return updated;
      } catch (err: unknown) {
        set({ error: 'Failed to update course' });
        notifyError(err, 'Failed to save course changes. Please try again.');
        return null;
      }
    },

    deleteCourse: async (courseId) => {
      try {
        await axiosInstance.delete(`/api/teacher/courses/${courseId}`);
        set((state) => ({
          courses: state.courses.filter((c) => c.id !== courseId),
          courseDetail: state.courseDetail?.id === courseId ? null : state.courseDetail,
          error: null,
        }));
        notifySuccess('Course deleted.');
      } catch (err: unknown) {
        set({ error: 'Failed to delete course' });
        notifyError(err, 'Failed to delete the course. Please try again.');
      }
    },

    publishCourse: async (courseId) => {
      try {
        await axiosInstance.post(`/api/teacher/courses/${courseId}/publish`);
        set((state) => ({
          courses: state.courses.map((c) => (c.id === courseId ? { ...c, status: 'Published' } : c)),
          error: null,
        }));
        notifySuccess('Course published. Students can now enroll.');
      } catch (err: unknown) {
        set({ error: 'Failed to publish course' });
        notifyError(err, 'Failed to publish the course. Please try again.');
      }
    },

    unpublishCourse: async (courseId) => {
      try {
        await axiosInstance.post(`/api/teacher/courses/${courseId}/unpublish`);
        set((state) => ({
          courses: state.courses.map((c) => (c.id === courseId ? { ...c, status: 'Draft' } : c)),
          error: null,
        }));
        notifySuccess('Course unpublished and hidden from students.');
      } catch (err: unknown) {
        set({ error: 'Failed to unpublish course' });
        notifyError(err, 'Failed to unpublish the course. Please try again.');
      }
    },

    submitCourseForReview: async (courseId) => {
      try {
        await axiosInstance.post(`/api/teacher/courses/${courseId}/submit-review`);
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === courseId ? { ...c, status: 'Under Review' } : c
          ),
          error: null,
        }));
        notifySuccess('Course submitted for review.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to submit course for review' });
        notifyError(err, 'Failed to submit the course for review. Please try again.');
        return false;
      }
    },

    archiveCourse: async (courseId) => {
      try {
        await axiosInstance.post(`/api/teacher/courses/${courseId}/archive`);
        set((state) => ({
          courses: state.courses.map((c) => (c.id === courseId ? { ...c, status: 'Archived' } : c)),
          error: null,
        }));
        notifySuccess('Course archived.');
      } catch (err: unknown) {
        set({ error: 'Failed to archive course' });
        notifyError(err, 'Failed to archive the course. Please try again.');
      }
    },

    restoreCourse: async (courseId) => {
      try {
        await axiosInstance.post(`/api/teacher/courses/${courseId}/restore`);
        set((state) => ({
          courses: state.courses.map((c) => (c.id === courseId ? { ...c, status: 'Draft' } : c)),
          error: null,
        }));
        notifySuccess('Course restored from archive.');
      } catch (err: unknown) {
        set({ error: 'Failed to restore course' });
        notifyError(err, 'Failed to restore the course. Please try again.');
      }
    },

    createLesson: async (courseId, payload) => {
      try {
        const res = await axiosInstance.post<TeacherLesson>(`/api/teacher/courses/${courseId}/lessons`, payload);
        const created = res.data;
        set((state) => ({
          lessons: [...state.lessons, created],
          error: null,
        }));
        notifySuccess('Lesson added to the curriculum.');
        return created;
      } catch (err: unknown) {
        set({ error: 'Failed to create lesson' });
        notifyError(err, 'Failed to add the lesson. Please try again.');
        return null;
      }
    },

    updateLesson: async (courseId, lessonId, payload) => {
      try {
        const res = await axiosInstance.patch<TeacherLesson>(
          `/api/teacher/courses/${courseId}/lessons/${lessonId}`,
          payload
        );
        const updated = res.data;
        set((state) => ({
          lessons: state.lessons.map((l) => (l.id === lessonId ? { ...l, ...updated } : l)),
          error: null,
        }));
        notifySuccess('Lesson updated.');
      } catch (err: unknown) {
        set({ error: 'Failed to update lesson' });
        notifyError(err, 'Failed to update the lesson. Please try again.');
      }
    },

    deleteLesson: async (courseId, lessonId) => {
      try {
        await axiosInstance.delete(`/api/teacher/courses/${courseId}/lessons/${lessonId}`);
        set((state) => ({
          lessons: state.lessons.filter((l) => l.id !== lessonId),
          error: null,
        }));
        notifySuccess('Lesson deleted.');
      } catch (err: unknown) {
        set({ error: 'Failed to delete lesson' });
        notifyError(err, 'Failed to delete the lesson. Please try again.');
      }
    },

    reorderLessons: async (courseId, lessonIds) => {
      try {
        await axiosInstance.post(`/api/teacher/courses/${courseId}/lessons/reorder`, {
          lesson_ids: lessonIds,
        });
        set((state) => ({
          lessons: [...lessonIds]
            .map((id) => state.lessons.find((l) => l.id === id))
            .filter((l): l is TeacherLesson => !!l),
          error: null,
        }));
      } catch (err: unknown) {
        set({ error: 'Failed to reorder lessons' });
        notifyError(err, "Couldn't save the new lesson order. Please try again.");
      }
    },

    uploadLessonContent: async (courseId, lessonId, file, onProgress) => {
      const formData = new FormData();
      formData.append('file', file);
      const toastId = toast.loading(`Uploading ${file.name}... 0%`);
      try {
        await axiosInstance.post(
          `/api/teacher/courses/${courseId}/lessons/${lessonId}/upload`,
          formData,
          {
            headers: { 'Content-Type': 'multipart/form-data' },
            onUploadProgress: (progressEvent) => {
              if (progressEvent.total && onProgress) {
                const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                onProgress(percent);
                toast.loading(`Uploading ${file.name}... ${percent}%`, { id: toastId });
              }
            },
          }
        );
        toast.success('Upload complete! Transcoding will start shortly.', { id: toastId });
      } catch (err: unknown) {
        set({ error: 'Failed to upload lesson content' });
        notifyError(err, `Failed to upload ${file.name}. Please try again.`);
        toast.dismiss(toastId);
      }
    },

    uploadThumbnail: async (courseId, file) => {
      try {
        const formData = new FormData();
        formData.append('image', file);
        const res = await axiosInstance.post<{ thumbnail?: string }>(
          `/api/teacher/courses/${courseId}/thumbnail`,
          formData,
          { headers: { 'Content-Type': 'multipart/form-data' } }
        );
        const url = res.data?.thumbnail ?? null;
        if (url) {
          set((state) => ({
            courses: state.courses.map((c) => (c.id === courseId ? { ...c, thumbnail: url } : c)),
            courseDetail:
              state.courseDetail?.id === courseId
                ? { ...state.courseDetail, thumbnail: url }
                : state.courseDetail,
          }));
        }
        return url;
      } catch (err: unknown) {
        notifyError(err, 'Failed to upload course thumbnail.');
        return null;
      }
    },

    uploadCourseMaterial: async (courseId, file, kind = "other") => {
      try {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("kind", kind);
        await axiosInstance.post(
          `/api/teacher/courses/${courseId}/materials`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
        return true;
      } catch (err: unknown) {
        notifyError(err, `Failed to upload ${file.name}. Please try again.`);
        return false;
      }
    },

    resetDetail: () => {
      set({ courseDetail: null, lessons: [], isDetailLoading: false });
    },
  }))
);
