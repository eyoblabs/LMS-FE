export type CourseStatus = "Published" | "In Review" | "Approved" | "Draft" | "Archived";
export type CourseType = "long_term" | "short_term";

export interface AdminCourseLesson {
  id: string;
  courseId: string;
  title: string;
  order: number;
  durationSeconds: number;
  isPreview: boolean;
  videoUrl?: string | null;
  audioUrl?: string | null;
  pdfUrl?: string | null;
  hlsMasterUrl?: string | null;
  transcodingStatus?: string;
  createdAt: string;
}

export interface AdminCourse {
  id: string;
  title: string;
  titleAmharic: string;
  description: string;
  category: string;
  courseType: CourseType;
  program: string | null;
  programName?: string | null;
  teacher: string | null;
  teacherName?: string | null;
  teacherEmail?: string | null;
  teacherAvatar?: string | null;
  isFree: boolean;
  price: string | number;
  currency: string;
  thumbnail: string | null;
  isPublished: boolean;
  publishedAt: string | null;
  isArchived: boolean;
  archivedAt: string | null;
  reviewStatus: "not_submitted" | "in_review" | "approved";
  status: CourseStatus;
  students: number;
  lessonsCount: number;
  lessons?: AdminCourseLesson[];
  createdAt: string;
  updatedAt: string;
}

export interface CourseOversightStats {
  totalCourses: number;
  publishedCourses: number;
  inReviewCourses: number;
  draftCourses: number;
  archivedCourses: number;
  totalStudents: number;
  totalLessons: number;
}

export interface CourseFilterParams {
  search: string;
  status: CourseStatus | "All";
  category: string | "All";
  courseType: CourseType | "All";
  sortBy: "newest" | "oldest" | "title" | "students" | "lessons";
}
