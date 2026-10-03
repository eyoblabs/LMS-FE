export interface ProgramModule {
  id: string;
  title: string;
  topics: string[];
}

export interface StudentReview {
  quote: string;
  author: string;
  role: string;
  avatarUrl?: string;
  rating: number;
}

export interface ProgramInfo {
  duration: string;
  lessons: string;
  level: string;
  language: string;
  certificate: string;
  lastUpdated: string;
}

export interface ProgramItem {
  id: string;
  slug: string;
  title: string;
  titleAmharic?: string;
  duration: string;
  rating: string | number;
  image: string;
  description?: string;
  enrolledStudents?: number;
}

export interface ProgramDetail extends ProgramItem {
  reviewsCount?: number;
  instructor?: string;
  price?: string | number;
  currency?: string;
  overview: string;
  modules: ProgramModule[];
  review: StudentReview;
  info: ProgramInfo;
}
