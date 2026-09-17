export interface StudentCourseItem {
  id: string;
  title: string;
  instructor: string;
  department?: string;
  progressPercent: number;
  currentLesson: string;
  badge?: string;
  category?: string;
  status: 'in_progress' | 'not_started' | 'completed' | 'saved';
  thumbnailPattern?: string;
}

export interface CourseCurriculumModuleItem {
  id: string;
  title: string;
  isCompleted?: boolean;
  isActive?: boolean;
  isLocked?: boolean;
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
