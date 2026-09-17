import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { StudentDashboardData } from '@/types/student/dashboard';

const INITIAL_DASHBOARD_DATA: StudentDashboardData = {
  greeting: {
    studentName: 'Dawit',
    dateText: 'THURSDAY · JULY 30, 2026',
    subtext: 'Continue your learning journey.',
    academicStanding: 'Academic standing · Good',
  },
  metrics: [
    { id: '1', label: 'Active programs', value: '01', subtext: 'Zema Bet · Year 1', iconType: 'programs' },
    { id: '2', label: 'Active courses', value: '04', subtext: 'One lesson due today', iconType: 'courses' },
    { id: '3', label: 'Overall progress', value: '42%', subtext: 'On track this term', iconType: 'progress' },
    { id: '4', label: 'Attendance', value: '91%', subtext: 'Excellent standing', iconType: 'attendance' },
  ],
  continueLearning: {
    id: 'c1',
    courseTitle: "Ge'ez Language — Level 1",
    programType: 'Long-term program',
    moduleInfo: 'Module 3 · Lesson 4 — Introduction to Grammar',
    progressPercent: 58,
    lastAccessed: 'Last accessed today, 09:40 AM',
    thumbnailLabel: "GE'EZ LANGUAGE",
  },
  upcomingClasses: [
    {
      id: 'uc1',
      time: '10:00',
      duration: 'AM · 90 MIN',
      status: 'STARTING SOON',
      title: 'Qene Composition, Module 4',
      instructor: 'Memhir Yohannes',
      location: 'Online classroom',
    },
    {
      id: 'uc2',
      time: '02:00',
      duration: 'PM · 60 MIN',
      status: 'UPCOMING',
      title: 'Zema — Voice & Chant Practice',
      instructor: 'Memhir Abebe',
      location: 'Online classroom',
    },
  ],
  assignments: [
    {
      id: 'as1',
      title: 'Grammar exercises: Noun forms',
      course: "Ge'ez Language",
      dueDate: 'Due tomorrow, 11:59 PM',
      status: 'In progress',
    },
  ],
  programProgress: {
    programName: 'Zema Bet',
    period: 'Year 1 · Semester 1',
    overallPercent: 42,
    attendancePercent: 91,
    activeCoursesRatio: '3 / 5',
  },
  quizNotice: {
    title: 'Quiz available',
    description: 'Module 3 knowledge check unlocks after this lesson.',
  },
  certificates: {
    earnedCount: 1,
  },
};

interface StudentDashboardState {
  data: StudentDashboardData;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  isSidebarOpen: boolean;
  isSidebarCollapsed: boolean;
  setSearchQuery: (query: string) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebarCollapsed: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  fetchDashboardData: () => Promise<void>;
}

export const useStudentDashboardStore = create<StudentDashboardState>()(
  devtools((set) => ({
    data: INITIAL_DASHBOARD_DATA,
    isLoading: false,
    error: null,
    searchQuery: '',
    isSidebarOpen: false,
    isSidebarCollapsed: false,

    setSearchQuery: (query) => set({ searchQuery: query }),
    toggleSidebar: () => set((s) => ({ isSidebarOpen: !s.isSidebarOpen })),
    setSidebarOpen: (open) => set({ isSidebarOpen: open }),
    toggleSidebarCollapsed: () => set((s) => ({ isSidebarCollapsed: !s.isSidebarCollapsed })),
    setSidebarCollapsed: (collapsed) => set({ isSidebarCollapsed: collapsed }),

    fetchDashboardData: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<StudentDashboardData>('/api/student/dashboard');
        if (res.data && typeof res.data === 'object') {
          set({ data: res.data, isLoading: false });
        } else {
          set({ isLoading: false });
        }
      } catch (err: unknown) {
        // Fallback gracefully to default mocked data
        const msg = err instanceof Error ? err.message : 'Failed to load dashboard';
        set({ error: msg, isLoading: false });
      }
    },
  }))
);
