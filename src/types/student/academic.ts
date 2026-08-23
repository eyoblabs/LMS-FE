export type StudentCourseStatus = "in_progress" | "completed" | "dropped";

export interface StudentCourse {
  id: string;
  title: string;
  titleAmharic?: string | null;
  category: string;
  level: string;
  teacherName?: string;
  thumbnail?: string;
  progressPercentage: number;
  totalLessons: number;
  completedLessons: number;
  status: StudentCourseStatus;
  enrolledAt: string;
  lastAccessedAt?: string;
}

export interface StudentLesson {
  id: string;
  courseId: string;
  title: string;
  order: number;
  durationSeconds?: number;
  isCompleted: boolean;
  videoUrl?: string;
  hlsMasterUrl?: string;
  audioUrl?: string;
  pdfUrl?: string;
}

export interface StudentAcademicSummary {
  gpa: number;
  totalCreditsEarned: number;
  totalCoursesEnrolled: number;
  completedCoursesCount: number;
  studyHoursThisWeek: number;
  attendanceRate: number;
  subjectScores: {
    subject: string;
    score: number;
    gradeLetter: string;
  }[];
}

export interface StudentAttendanceRecord {
  id: string;
  date: string;
  courseTitle: string;
  status: "Present" | "Late" | "Absent" | "Excused";
}
