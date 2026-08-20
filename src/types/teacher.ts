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
  | "counseling";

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

export type TeacherCourseStatus = "Draft" | "Published" | "Under Review";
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

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  enrolledCourses: string[]; // Course IDs
  progress: number;
  lastActive: string;
}

export interface LiveClass {
  id: string;
  title: string;
  courseId: string;
  scheduledAt: string; // ISO String
  durationMinutes: number;
  status: "Scheduled" | "Live" | "Completed" | "Cancelled";
  meetingLink?: string;
  attendees?: { initials: string; avatarUrl?: string }[];
}

export interface TeacherAnalytics {
  totalRevenue: number;
  totalStudents: number;
  activeCourses: number;
  averageRating: number;
  activeLearners: number;
  activeLearnersLastMonth: number;
  activeLearnersDelta: number;
  courseCompletion: number;
  courseCompletionDelta: number;
  pendingReviews: number;
  pendingReviewsToday: number;
  revenueByMonth: { month: string; amount: number }[];
  studentGrowth: { month: string; students: number }[];
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
