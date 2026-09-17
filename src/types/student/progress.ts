export interface CourseProgressItem {
  id: string;
  courseId: string;
  number: number;
  title: string;
  completionPercent: number;
  gradeAverage?: string;
  attendancePercent?: number;
  courseHref?: string;
}
