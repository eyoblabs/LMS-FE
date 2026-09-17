export interface StudentDashboardMetric {
  id: string;
  label: string;
  value: string | number;
  subtext: string;
  iconType: 'programs' | 'courses' | 'progress' | 'attendance';
  badgeColor?: string;
}

export interface ContinueLearningItem {
  id: string;
  courseTitle: string;
  programType: string;
  moduleInfo: string;
  progressPercent: number;
  lastAccessed: string;
  thumbnailLabel: string;
}

export interface UpcomingClassItem {
  id: string;
  time: string;
  duration: string;
  status: 'STARTING SOON' | 'UPCOMING';
  title: string;
  instructor: string;
  location: string;
}

export interface StudentAttentionAssignment {
  id: string;
  title: string;
  course: string;
  dueDate: string;
  status: 'In progress' | 'Pending' | 'Submitted';
}

export interface ProgramProgressSummary {
  programName: string;
  period: string;
  overallPercent: number;
  attendancePercent: number;
  activeCoursesRatio: string;
}

export interface StudentDashboardData {
  greeting: {
    studentName: string;
    dateText: string;
    subtext: string;
    academicStanding: string;
  };
  metrics: StudentDashboardMetric[];
  continueLearning: ContinueLearningItem;
  upcomingClasses: UpcomingClassItem[];
  assignments: StudentAttentionAssignment[];
  programProgress: ProgramProgressSummary;
  quizNotice: {
    title: string;
    description: string;
  };
  certificates: {
    earnedCount: number;
  };
}
