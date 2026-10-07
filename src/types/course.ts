export interface CourseLesson {
  id: string;
  course?: string;
  title: string;
  order: number;
  durationSeconds: number;
  isPreview: boolean;
  videoUrl?: string | null;
  audioUrl?: string | null;
  pdfUrl?: string | null;
  hasSyncData?: boolean;
}

export interface PublicCourseItem {
  id: string;
  title: string;
  titleAmharic?: string;
  description?: string;
  category?: string;
  teacherName?: string;
  courseType?: string;
  isFree?: boolean;
  price?: number | string;
  currency?: string;
  thumbnail?: string | null;
  lessonsCount?: number;
  students?: number;
  durationSeconds?: number;
  averageRating?: number | null;
  reviewCount?: number;
}

export interface PublicCourseDetail extends PublicCourseItem {
  lessons: CourseLesson[];
  prerequisites?: Array<{ id: string; title: string; completed?: boolean | null }>;
  isEnrolled?: boolean;
}

export interface DisplayCourse {
  id: string;
  image: string;
  duration: string;
  lessons: string;
  title: string;
  price: string;
  isFree?: boolean;
  category: string;
  teacherName: string;
  rating?: string;
  reviewCount?: number;
}

