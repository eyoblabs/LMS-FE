import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { CourseDetailFull, StudentCourseItem } from '@/types/student/courseDetail';

const MOCK_COURSES: StudentCourseItem[] = [
  {
    id: 'geez-1',
    title: "Ge'ez Language — Level 1",
    instructor: 'Memhir Yohannes',
    department: 'Zema Bet Department',
    progressPercent: 68,
    currentLesson: 'Current lesson: Introduction to Grammar',
    status: 'in_progress',
  },
  {
    id: 'church-history',
    title: 'Church History',
    instructor: 'Memhir Selam',
    department: 'Theology Department',
    progressPercent: 82,
    currentLesson: 'Last activity: Medieval Ethiopia',
    status: 'in_progress',
  },
  {
    id: 'zema-foundations',
    title: 'Zema Foundations',
    instructor: 'Memhir Abebe',
    department: 'Zema Bet Department',
    progressPercent: 41,
    currentLesson: 'Next: Voice & Chant Practice',
    status: 'in_progress',
  },
];

const MOCK_DETAIL: CourseDetailFull = {
  id: 'geez-1',
  title: "Ge'ez Language — Level 1",
  badge: 'LONG-TERM PROGRAM · YEAR 1',
  instructor: 'Memhir Yohannes',
  department: 'Zema Bet Department',
  description:
    'Build a grounded reading knowledge of Ge’ez through language roots, grammar, and liturgical texts.',
  progressPercent: 68,
  currentLessonTitle: 'Introduction to Grammar',
  currentModuleTitle: 'Module 3',
  learningObjectives: [
    'Understand foundational Ge’ez grammar patterns.',
    'Interpret essential vocabulary in context.',
    'Practice reading selected traditional materials.',
  ],
  requirements: {
    totalLessons: 18,
    completedLessons: 14,
    totalQuizzes: 3,
    passedQuizzes: 2,
    assessmentNote: 'scheduled after all modules',
  },
  modules: [
    {
      id: 'm1',
      title: 'Module 1 · Foundations',
      items: [
        { id: 'l1', title: 'Alphabet & sounds', isCompleted: true },
        { id: 'l2', title: 'Reading practice', isCompleted: true },
      ],
    },
    {
      id: 'm2',
      title: 'Module 2 · Word structure',
      items: [
        { id: 'l3', title: 'The root system', isCompleted: true },
        { id: 'l4', title: 'Nouns & gender', isCompleted: true },
      ],
    },
    {
      id: 'm3',
      title: 'Module 3 · Grammar',
      items: [
        { id: 'l5', title: 'Introduction to Grammar', isActive: true },
        { id: 'l6', title: 'Knowledge check', isLocked: true },
      ],
    },
  ],
  resources: [
    { id: 'r1', title: 'Grammar reference sheet', fileType: 'pdf' },
    { id: 'r2', title: 'Lesson transcript', fileType: 'pdf' },
  ],
  nextActivity: {
    title: 'Module 3 knowledge check',
    questionsCount: 8,
    passingScore: '70%',
    attempts: 2,
  },
};

interface StudentCourseViewState {
  courses: StudentCourseItem[];
  selectedFilter: string;
  courseDetail: CourseDetailFull;
  isLoading: boolean;
  setSelectedFilter: (filter: string) => void;
  fetchMyCourses: () => Promise<void>;
  fetchCourseDetail: (courseId: string) => Promise<void>;
}

export const useStudentCourseViewStore = create<StudentCourseViewState>()(
  devtools((set) => ({
    courses: MOCK_COURSES,
    selectedFilter: 'All',
    courseDetail: MOCK_DETAIL,
    isLoading: false,

    setSelectedFilter: (filter) => set({ selectedFilter: filter }),

    fetchMyCourses: async () => {
      set({ isLoading: true });
      try {
        const res = await axiosInstance.get('/api/student/courses');
        if (Array.isArray(res.data) && res.data.length > 0) {
          set({ courses: res.data, isLoading: false });
        } else {
          set({ isLoading: false });
        }
      } catch {
        set({ isLoading: false });
      }
    },

    fetchCourseDetail: async (courseId: string) => {
      set({ isLoading: true });
      try {
        const res = await axiosInstance.get(`/api/student/courses/${courseId}`);
        if (res.data && typeof res.data === 'object') {
          set({ courseDetail: res.data, isLoading: false });
        } else {
          set({ isLoading: false });
        }
      } catch {
        set({ isLoading: false });
      }
    },
  }))
);
