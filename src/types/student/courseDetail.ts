export type CourseProgressStatus = 'in_progress' | 'not_started' | 'completed';

export type CourseListFilter = 'all' | CourseProgressStatus | 'saved';

export interface StudentCourseItem {
  id: string;
  title: string;
  instructor: string;
  department?: string;
  thumbnail?: string;
  progressPercent: number;
  currentLesson: string;
  badge?: string;
  category?: string;
  status: CourseProgressStatus;
  isSaved?: boolean;
}

export interface CourseCurriculumModuleItem {
  id: string;
  title: string;
  isCompleted?: boolean;
  isActive?: boolean;
  isLocked?: boolean;
  videoUrl?: string;
  hlsMasterUrl?: string;
  audioUrl?: string;
  pdfUrl?: string;
}

export interface CourseCurriculumModule {
  id: string;
  title: string;
  items: CourseCurriculumModuleItem[];
}

export interface CourseDetailFull {
  id: string;
  title: string;
  badge: string;
  instructor: string;
  department: string;
  description: string;
  progressPercent: number;
  currentLessonTitle: string;
  currentModuleTitle: string;
  learningObjectives: string[];
  requirements: {
    totalLessons: number;
    completedLessons: number;
    totalQuizzes: number;
    passedQuizzes: number;
    assessmentNote: string;
  };
  modules: CourseCurriculumModule[];
  resources: {
    id: string;
    title: string;
    fileType: string;
    downloadUrl?: string;
  }[];
  nextActivity: {
    title: string;
    questionsCount: number;
    passingScore: string;
    attempts: number;
  };
}

// ── Backend response types (mirrors Django serializers) ──

export interface BackendCourseLesson {
  id: string;
  course: string;
  title: string;
  order: number;
  videoUrl: string | null;
  hlsMasterUrl: string | null;
  audioUrl: string | null;
  pdfUrl: string | null;
  durationSeconds: number | null;
  isPreview: boolean;
  hasSyncData: boolean;
  transcodingStatus: string | null;
  transcodingError: string | null;
  createdAt: string;
}

export interface BackendPrerequisite {
  id: string;
  title: string;
  completed: boolean | null;
}

export interface BackendCourseDetail {
  id: string;
  program: string | null;
  title: string;
  titleAmharic: string | null;
  description: string;
  category: string | null;
  teacher: string;
  teacherName: string;
  courseType: string;
  isFree: boolean;
  price: string;
  currency: string;
  thumbnail: string | null;
  isPublished: boolean;
  publishedAt: string | null;
  isArchived: boolean;
  archivedAt: string | null;
  reviewStatus: string;
  createdAt: string;
  updatedAt: string;
  students: number;
  lessonsCount: number;
  lessons: BackendCourseLesson[];
  prerequisites: BackendPrerequisite[];
  isEnrolled: boolean;
}

export interface BackendCourseEnrollment {
  id: string;
  course: BackendCourseListItem;
  isActive: boolean;
  enrolledAt: string;
  completedLessons: number;
  totalLessons: number;
  createdAt: string;
}

export interface BackendCourseListItem {
  id: string;
  program: string | null;
  title: string;
  titleAmharic: string | null;
  description: string;
  category: string | null;
  teacher: string;
  teacherName: string;
  courseType: string;
  isFree: boolean;
  price: string;
  currency: string;
  thumbnail: string | null;
  isPublished: boolean;
  publishedAt: string | null;
  isArchived: boolean;
  archivedAt: string | null;
  reviewStatus: string;
  createdAt: string;
  updatedAt: string;
  students: number;
  lessonsCount: number;
}

export interface BackendAssignment {
  id: string;
  title: string;
  description: string;
  dueDate: string | null;
  maxScore: number;
  status: string;
  allowedTypes: string[];
  maxFileSizeMb: number;
  createdAt: string;
  updatedAt: string;
}

export interface BackendQuiz {
  id: string;
  lesson: string;
  lessonTitle: string;
  title: string;
  description: string;
  timeLimitMinutes: number | null;
  passingScore: number;
  maxAttempts: number;
  randomizeOrder: boolean;
  isPublished: boolean;
  questions: Array<{
    id: string;
    text: string;
    order: number;
    questionType: string;
    choices: Array<{ id: string; text: string; order: number }>;
  }>;
  createdAt: string;
}

export interface StudentForumAuthor {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  role: string;
}

export interface BackendForumThread {
  id: string;
  courseId: string;
  title: string;
  author: StudentForumAuthor;
  isPinned: boolean;
  isLocked: boolean;
  postCount: number;
  lastActivityAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface BackendForumPost {
  id: string;
  threadId: string;
  author: StudentForumAuthor;
  body: string;
  isEdited: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BackendForumThreadDetail extends BackendForumThread {
  posts: BackendForumPost[];
}
