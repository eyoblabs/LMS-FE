export interface SemesterCourseItem {
  id: string;
  name: string;
  progressPercent: number;
  isCompleted?: boolean;
}

export interface CurriculumSemester {
  id: string;
  title: string;
  subtitle?: string;
  status: 'in_progress' | 'locked' | 'completed';
  courses?: SemesterCourseItem[];
  lockReason?: string[];
}

export interface CurriculumYear {
  id: string;
  title: string;
  status: 'in_progress' | 'locked' | 'completed';
  statusText: string;
}

export interface ProgramAssessment {
  id: string;
  dateBadge: string;
  title: string;
  details: string;
}

export interface ProgramTeacher {
  id: string;
  name: string;
  initials: string;
  course: string;
  officeHours: string;
  avatarUrl?: string;
}

export interface ProgramDetailData {
  pretitle: string;
  title: string;
  statusBadge: string;
  subtitle: string;
  progress: {
    overallPercent: number;
    attendancePercent: number;
    currentAverage: string;
    activeCoursesCount: number;
    nextMilestoneTitle: string;
    nextMilestoneDesc: string;
  };
  progression: {
    year: CurriculumYear;
    semesters: CurriculumSemester[];
    futureYears: CurriculumYear[];
  };
  upcomingAssessments: ProgramAssessment[];
  teachers: ProgramTeacher[];
}
