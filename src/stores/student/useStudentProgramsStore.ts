import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { ProgramDetailData } from '@/types/student/program';

const INITIAL_PROGRAM_DATA: ProgramDetailData = {
  pretitle: 'MY LONG-TERM PROGRAM',
  title: 'Zema Bet',
  statusBadge: 'Enrolled · Good standing',
  subtitle: 'Traditional chant, language, and liturgical learning · Year 1, Semester 1',
  progress: {
    overallPercent: 42,
    attendancePercent: 91,
    currentAverage: 'B+',
    activeCoursesCount: 3,
    nextMilestoneTitle: 'Complete Semester 1',
    nextMilestoneDesc: '2 courses and final oral assessment remaining.',
  },
  progression: {
    year: {
      id: 'y1',
      title: 'Year 1',
      status: 'in_progress',
      statusText: 'In progress',
    },
    semesters: [
      {
        id: 's1',
        title: 'Semester 1',
        status: 'in_progress',
        courses: [
          { id: 'c1', name: "Ge'ez Language", progressPercent: 68, isCompleted: true },
          { id: 'c2', name: 'Church History', progressPercent: 82, isCompleted: true },
          { id: 'c3', name: 'Zema Foundations', progressPercent: 41, isCompleted: false },
        ],
      },
      {
        id: 's2',
        title: 'Semester 2',
        status: 'locked',
        lockReason: ['Opens after Semester 1', 'Prerequisites required'],
      },
    ],
    futureYears: [
      {
        id: 'y2',
        title: 'Year 2',
        status: 'locked',
        statusText: 'Complete Year 1 first',
      },
    ],
  },
  upcomingAssessments: [
    {
      id: 'a1',
      dateBadge: 'AUG 05',
      title: "Ge'ez oral examination",
      details: 'Memhir Yohannes · 20 min',
    },
    {
      id: 'a2',
      dateBadge: 'AUG 12',
      title: 'Semester 1 written exam',
      details: 'Eligibility: attendance above 80%',
    },
  ],
  teachers: [
    {
      id: 't1',
      name: 'Memhir Yohannes',
      initials: 'MY',
      course: "Ge'ez Language",
      officeHours: 'Office hours Tue 3 PM',
    },
  ],
};

interface StudentProgramsState {
  program: ProgramDetailData;
  isLoading: boolean;
  error: string | null;
  fetchProgramDetail: () => Promise<void>;
}

export const useStudentProgramsStore = create<StudentProgramsState>()(
  devtools((set) => ({
    program: INITIAL_PROGRAM_DATA,
    isLoading: false,
    error: null,

    fetchProgramDetail: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<ProgramDetailData>('/api/student/programs/active');
        const payload =
          (res.data as unknown as { program?: ProgramDetailData; data?: ProgramDetailData })?.program ??
          (res.data as unknown as { data?: ProgramDetailData })?.data ??
          res.data;

        if (payload && typeof payload === 'object' && 'title' in payload) {
          set({ program: payload as ProgramDetailData, isLoading: false });
        } else {
          set({ isLoading: false });
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Failed to fetch program detail';
        set({ error: msg, isLoading: false });
      }
    },
  }))
);
