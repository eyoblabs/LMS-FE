import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { deriveCourseStatus } from '@/lib/student-course-filters';
import {
  CourseDetailFull,
  StudentCourseItem,
  CourseListFilter,
  BackendCourseDetail,
  BackendCourseEnrollment,
  BackendAssignment,
  BackendQuiz,
  BackendForumThread,
} from '@/types/student/courseDetail';

const SAVED_COURSES_KEY = 'gubaye-saved-course-ids';

function readSavedCourseIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SAVED_COURSES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function writeSavedCourseIds(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SAVED_COURSES_KEY, JSON.stringify(ids));
  } catch {
    /* storage unavailable */
  }
}

const EMPTY_DETAIL: CourseDetailFull = {
  id: '',
  title: '',
  badge: '',
  instructor: '',
  department: '',
  description: '',
  progressPercent: 0,
  currentLessonTitle: '',
  currentModuleTitle: '',
  learningObjectives: [],
  requirements: {
    totalLessons: 0,
    completedLessons: 0,
    totalQuizzes: 0,
    passedQuizzes: 0,
    assessmentNote: '',
  },
  modules: [],
  resources: [],
  nextActivity: {
    title: '',
    questionsCount: 0,
    passingScore: '',
    attempts: 0,
  },
};

function mapBackendCourseDetail(raw: BackendCourseDetail): CourseDetailFull {
  const lessons = raw.lessons ?? [];
  const completedLessons = lessons.filter(
    (l) => Boolean((l as unknown as { isCompleted?: boolean; completed?: boolean }).isCompleted || (l as unknown as { isCompleted?: boolean; completed?: boolean }).completed)
  );
  const completedCount = completedLessons.length;
  const totalLessons = raw.lessonsCount || lessons.length;
  const progressPercent =
    totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const firstActiveIndex = Math.min(completedCount, Math.max(0, lessons.length - 1));
  const firstActive = lessons[firstActiveIndex];
  const currentLessonTitle = firstActive?.title ?? lessons[0]?.title ?? '';
  const moduleTitle = currentLessonTitle
    ? `${raw.title} · Lesson ${firstActiveIndex + 1}`
    : '';

  return {
    id: raw.id,
    title: raw.title,
    badge: raw.courseType?.replace(/_/g, ' ')?.toUpperCase() ?? 'COURSE',
    instructor: raw.teacherName,
    department: raw.category ?? raw.titleAmharic ?? '',
    description: raw.description ?? '',
    progressPercent,
    currentLessonTitle,
    currentModuleTitle: moduleTitle,
    learningObjectives: raw.prerequisites?.map((p) => p.title) ?? [],
    requirements: {
      totalLessons,
      completedLessons: completedCount,
      totalQuizzes: 0,
      passedQuizzes: 0,
      assessmentNote: 'scheduled after all modules',
    },
    modules: [
      {
        id: raw.id,
        title: raw.title,
        items: lessons.map((l, idx) => {
          const isDone = Boolean(
            (l as unknown as { isCompleted?: boolean; completed?: boolean }).isCompleted ||
            (l as unknown as { isCompleted?: boolean; completed?: boolean }).completed
          );
          return {
            id: l.id,
            title: l.title,
            isCompleted: isDone,
            isActive: idx === firstActiveIndex,
            isLocked: idx > firstActiveIndex && !l.isPreview,
            videoUrl: l.videoUrl ?? undefined,
            hlsMasterUrl: l.hlsMasterUrl ?? undefined,
            audioUrl: l.audioUrl ?? undefined,
            pdfUrl: l.pdfUrl ?? undefined,
          };
        }),
      },
    ],
    resources: lessons
      .filter((l) => l.pdfUrl)
      .map((l) => ({
        id: l.id,
        title: l.title,
        fileType: 'pdf',
        downloadUrl: l.pdfUrl ?? undefined,
      })),
    nextActivity: {
      title: currentLessonTitle ? `Continue: ${currentLessonTitle}` : 'Start course',
      questionsCount: 0,
      passingScore: 'N/A',
      attempts: 0,
    },
  };
}

interface TabDataState {
  backendCourse: BackendCourseDetail | null;
  assignments: BackendAssignment[];
  quizzes: BackendQuiz[];
  threads: BackendForumThread[];
  threadCount: number;
  isLoadingCourse: boolean;
  isLoadingAssignments: boolean;
  isLoadingQuizzes: boolean;
  isLoadingThreads: boolean;
  fetchCourseDetail: (courseId: string) => Promise<void>;
  fetchAssignments: (courseId: string) => Promise<void>;
  fetchQuizzes: (courseId: string) => Promise<void>;
  fetchThreads: (courseId: string) => Promise<void>;
}

export const useCourseTabDataStore = create<TabDataState>()(
  devtools((set) => ({
    backendCourse: null,
    assignments: [],
    quizzes: [],
    threads: [],
    threadCount: 0,
    isLoadingCourse: false,
    isLoadingAssignments: false,
    isLoadingQuizzes: false,
    isLoadingThreads: false,

    fetchCourseDetail: async (courseId: string) => {
      set({ isLoadingCourse: true });
      try {
        const res = await axiosInstance.get(`/api/student/courses/${courseId}`);
        if (res.data && typeof res.data === 'object' && 'id' in res.data) {
          set({ backendCourse: res.data as BackendCourseDetail, isLoadingCourse: false });
        } else {
          set({ isLoadingCourse: false });
        }
      } catch {
        set({ isLoadingCourse: false });
      }
    },

    fetchAssignments: async (courseId: string) => {
      set({ isLoadingAssignments: true });
      try {
        const res = await axiosInstance.get(`/api/student/courses/${courseId}/assignments`);
        const data = res.data?.data ?? res.data;
        if (Array.isArray(data)) {
          set({ assignments: data as BackendAssignment[], isLoadingAssignments: false });
        } else {
          set({ isLoadingAssignments: false });
        }
      } catch {
        set({ isLoadingAssignments: false });
      }
    },

    fetchQuizzes: async (courseId: string) => {
      set({ isLoadingQuizzes: true });
      try {
        const res = await axiosInstance.get(`/api/student/courses/${courseId}/quizzes`);
        if (Array.isArray(res.data)) {
          set({ quizzes: res.data as BackendQuiz[], isLoadingQuizzes: false });
        } else {
          set({ isLoadingQuizzes: false });
        }
      } catch {
        set({ isLoadingQuizzes: false });
      }
    },

    fetchThreads: async (courseId: string) => {
      set({ isLoadingThreads: true });
      try {
        const res = await axiosInstance.get(`/api/student/courses/${courseId}/forums/threads`);
        const results = res.data?.results ?? (Array.isArray(res.data) ? res.data : []);
        const count = res.data?.count ?? results.length;
        if (Array.isArray(results)) {
          set({
            threads: results as BackendForumThread[],
            threadCount: count,
            isLoadingThreads: false,
          });
        } else {
          set({ isLoadingThreads: false });
        }
      } catch {
        set({ isLoadingThreads: false });
      }
    },
  })),
);

interface StudentCourseViewState {
  courses: StudentCourseItem[];
  selectedFilter: CourseListFilter;
  courseDetail: CourseDetailFull;
  isLoading: boolean;
  hasLoaded: boolean;
  error: string | null;
  setSelectedFilter: (filter: CourseListFilter) => void;
  fetchMyCourses: () => Promise<void>;
  fetchCourseDetail: (courseId: string) => Promise<void>;
  toggleSaved: (courseId: string) => void;
}

export const useStudentCourseViewStore = create<StudentCourseViewState>()(
  devtools((set) => ({
    courses: [],
    selectedFilter: 'all',
    courseDetail: EMPTY_DETAIL,
    isLoading: false,
    hasLoaded: false,
    error: null,

    setSelectedFilter: (filter) => set({ selectedFilter: filter }),

    fetchMyCourses: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get('/api/student/courses');
        const enrollments: BackendCourseEnrollment[] = res.data?.enrollments;
        if (!Array.isArray(enrollments)) {
          set({ courses: [], hasLoaded: true, isLoading: false });
          return;
        }
        const savedIds = readSavedCourseIds();
        const mapped: StudentCourseItem[] = enrollments.map((e) => {
          const pct =
            e.course && e.totalLessons > 0
              ? Math.round((e.completedLessons / e.totalLessons) * 100)
              : 0;
          return {
            id: e.course?.id ?? e.id,
            title: e.course?.title ?? 'Untitled course',
            instructor: e.course?.teacherName ?? '',
            department: e.course?.category ?? '',
            thumbnail: e.course?.thumbnail ?? undefined,
            progressPercent: pct,
            currentLesson: '',
            badge: e.course?.courseType?.replace(/_/g, ' ')?.toUpperCase() ?? undefined,
            category: e.course?.category ?? undefined,
            status: deriveCourseStatus(pct),
            isSaved: savedIds.includes(e.course?.id ?? e.id),
          };
        });
        set({ courses: mapped, hasLoaded: true, isLoading: false });
      } catch {
        set({ error: 'load_error', hasLoaded: true, isLoading: false });
      }
    },

    fetchCourseDetail: async (courseId: string) => {
      set({ isLoading: true });
      try {
        const res = await axiosInstance.get(`/api/student/courses/${courseId}`);
        if (res.data && typeof res.data === 'object' && 'id' in res.data) {
          set({
            courseDetail: mapBackendCourseDetail(res.data as BackendCourseDetail),
            isLoading: false,
          });
        } else {
          set({ isLoading: false });
        }
      } catch {
        set({ isLoading: false });
      }
    },

    toggleSaved: (courseId: string) => {
      const savedIds = readSavedCourseIds();
      const isSaved = savedIds.includes(courseId);
      const next = isSaved ? savedIds.filter((id) => id !== courseId) : [...savedIds, courseId];
      writeSavedCourseIds(next);
      set((state) => ({
        courses: state.courses.map((c) =>
          c.id === courseId ? { ...c, isSaved: !isSaved } : c,
        ),
      }));
    },
  })),
);