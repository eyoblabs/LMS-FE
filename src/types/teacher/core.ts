import { PaginatedResponse } from '../api';

export type { PaginatedResponse };

export type TeacherView =
  | "dashboard"
  | "courses"
  | "analytics"
  | "live-classes"
  | "assignments"
  | "quizzes"
  | "notifications"
  | "reports"
  | "students"
  | "profile"
  | "progress-insights"
  | "cohorts"
  | "certificates"
  | "moderation"
  | "audio-feedback"
  | "fees"
  | "messages"
  | "forums";

export type TeacherModal =
  | ""
  | "create"
  | "submit"
  | "reschedule"
  | "lesson"
  | "success"
  | "permission"
  | "offline"
  | "error"
  | "new-course"
  | "schedule-live"
  | "new-assignment"
  | "new-quiz";

export type TeacherCourseStatus = "Draft" | "Published" | "Under Review" | "Archived";
export type CourseStatusFilter = "all" | TeacherCourseStatus | "published" | "draft" | "under-review";

export interface Course {
  id: string;
  title: string;
  category: string;
  level: string;
  language: string;
  price: string;
  students: number;
  rating: number;
  status: TeacherCourseStatus;
  thumbnail?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TeacherLesson {
  id: string;
  title: string;
  order: number;
  videoUrl?: string;
  hlsMasterUrl?: string;
  transcodingStatus?: "pending" | "processing" | "completed" | "failed";
  transcodingError?: string;
  audioUrl?: string;
  pdfUrl?: string;
  durationSeconds?: number;
  isPreview?: boolean;
}

export interface TeacherCourseDetail extends Course {
  lessons: TeacherLesson[];
  titleAmharic?: string | null;
  courseType?: string | null;
  isFree?: boolean;
  priceAmount?: number;
  isPublished?: boolean;
  teacherName?: string;
}

export interface CoursePayload {
  title: string;
  title_amharic?: string;
  description?: string;
  short_description?: string;
  course_type?: "short_term" | "long_term";
  is_free?: boolean;
  price?: number;
  currency?: string;
}

export interface LessonPayload {
  title: string;
  order?: number;
  video_url?: string;
  hls_master_url?: string;
  transcoding_status?: "pending" | "processing" | "completed" | "failed";
  transcoding_error?: string;
  audio_url?: string;
  pdf_url?: string;
  duration_seconds?: number;
  is_preview?: boolean;
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  enrolledCourses: string[];
  progress: number;
  lastActive: string;
}

export interface TeacherStudentCourseProgress {
  courseId: string;
  courseTitle: string;
  completedLessons: number;
  totalLessons: number;
  progress: number;
}

export interface TeacherStudentDetail {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  courses: TeacherStudentCourseProgress[];
  overallProgress: number;
  grades: {
    quiz: number | null;
    assignment: number | null;
    audio: number | null;
    fekad: boolean | null;
  };
  mastery: number | null;
  attendanceAvailable: boolean;
  recentActivity: {
    date: string;
    type: "lesson" | "quiz" | "assignment";
    title: string;
  }[];
}
