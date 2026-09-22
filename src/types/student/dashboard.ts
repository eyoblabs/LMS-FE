export type StudentDashboardIconType =
  | 'programs'
  | 'courses'
  | 'progress'
  | 'attendance';

export interface StudentDashboardGreeting {
  studentName: string;
  dateText: string;
  subtext: string;
}

export interface StudentDashboardMetrics {
  activePrograms: number;
  activeCourses: number;
  inProgressCourses: number;
  completedCourses: number;
  overallProgress: number;
  attendancePercent: number | null;
  attendedSessions: number;
  scheduledSessions: number;
}

export interface ContinueLearningItem {
  courseId: string;
  courseTitle: string;
  thumbnail: string | null;
  programName: string | null;
  progressPercent: number;
  completedLessons: number;
  totalLessons: number;
  lastAccessedLabel: string;
}

export type UpcomingClassBadge = 'LIVE NOW' | 'STARTING SOON' | 'UPCOMING';

export interface UpcomingClassItem {
  id: string;
  title: string;
  courseId: string;
  courseTitle: string;
  instructor: string;
  scheduledAt: string;
  status: string;
  badge: UpcomingClassBadge;
  dateLabel: string;
  timeLabel: string;
}

export interface StudentAttentionAssignment {
  id: string;
  title: string;
  courseId: string;
  courseTitle: string;
  dueDate: string | null;
  isOverdue: boolean;
}

export interface ProgramProgressSummary {
  programName: string | null;
  period: string | null;
  overallPercent: number;
  attendancePercent: number | null;
  activeCourses: number;
  programCourseCount: number | null;
}

export interface QuizNoticeItem {
  id: string;
  title: string;
  description: string;
  courseId: string;
  courseTitle: string;
}

export interface CertificateListItem {
  id: string;
  certificateNumber: string;
  courseId: string;
  courseTitle: string;
  issuedAt: string | null;
  verifyUrl: string;
}

export interface StudentDashboardData {
  greeting: StudentDashboardGreeting;
  metrics: StudentDashboardMetrics;
  continueLearning: ContinueLearningItem | null;
  upcomingClasses: UpcomingClassItem[];
  assignments: StudentAttentionAssignment[];
  programProgress: ProgramProgressSummary;
  quizNotice: QuizNoticeItem | null;
  certificates: {
    earnedCount: number;
    recent: CertificateListItem[];
  };
}

export interface StudentDashboardMetric {
  id: string;
  label: string;
  value: string | number;
  subtext: string;
  iconType: StudentDashboardIconType;
}