import {
  CourseListFilter,
  StudentCourseItem,
  CourseProgressStatus,
} from "@/types/student/courseDetail";

export const COURSE_FILTER_KEYS: readonly CourseListFilter[] = [
  "all",
  "in_progress",
  "not_started",
  "completed",
  "saved",
];

/** Derive a course's lifecycle status from its completion percentage. */
export function deriveCourseStatus(progressPercent: number): CourseProgressStatus {
  if (progressPercent >= 100) return "completed";
  if (progressPercent > 0) return "in_progress";
  return "not_started";
}

/** Apply the active tab filter; the "saved" tab is driven by the bookmark flag. */
export function filterStudentCourses(
  courses: StudentCourseItem[],
  filter: CourseListFilter,
): StudentCourseItem[] {
  switch (filter) {
    case "all":
      return courses;
    case "saved":
      return courses.filter((c) => c.isSaved === true);
    case "in_progress":
      return courses.filter((c) => c.status === "in_progress");
    case "not_started":
      return courses.filter((c) => c.status === "not_started");
    case "completed":
      return courses.filter((c) => c.status === "completed");
    default:
      return courses;
  }
}

export function courseFilterCounts(
  courses: StudentCourseItem[],
): Record<CourseListFilter, number> {
  return COURSE_FILTER_KEYS.reduce(
    (acc, key) => {
      if (key === "all") {
        acc.all = courses.length;
      } else if (key === "saved") {
        acc.saved = courses.filter((c) => c.isSaved === true).length;
      } else {
        acc[key] = courses.filter((c) => c.status === key).length;
      }
      return acc;
    },
    { all: 0, in_progress: 0, not_started: 0, completed: 0, saved: 0 },
  );
}