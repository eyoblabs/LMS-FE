import { type IFuseOptions } from "fuse.js";
import { Course, LiveClass, Student } from "@/types/teacher";
import { TeacherAssignment, TeacherQuiz } from "@/lib/api/teacherApi";

export type SearchKind = "course" | "student" | "assignment" | "quiz" | "live-class";

export interface SearchRecord {
  kind: SearchKind;
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  keywords: string[];
}

export interface TeacherSearchData {
  courses: Course[];
  students: Student[];
  liveClasses: LiveClass[];
  assignments: TeacherAssignment[];
  quizzes: TeacherQuiz[];
}

export const SEARCH_KIND_LABELS: Record<SearchKind, string> = {
  course: "Courses",
  student: "Students",
  assignment: "Assignments",
  quiz: "Quizzes",
  "live-class": "Live classes",
};

export const SEARCH_KIND_ORDER: SearchKind[] = [
  "course",
  "live-class",
  "assignment",
  "quiz",
  "student",
];

export const MAX_RESULTS_PER_GROUP = 4;

export function buildSearchRecords(data: TeacherSearchData): SearchRecord[] {
  const records: SearchRecord[] = [];

  for (const course of data.courses) {
    records.push({
      kind: "course",
      id: course.id,
      title: course.title,
      subtitle: `${course.category} · ${course.level}`,
      tag: course.status,
      keywords: [course.category, course.level, course.language, course.status],
    });
  }

  for (const student of data.students) {
    records.push({
      kind: "student",
      id: student.id,
      title: `${student.firstName} ${student.lastName}`.trim(),
      subtitle: student.email,
      tag: `${student.progress}%`,
      keywords: [student.email, student.firstName, student.lastName],
    });
  }

  for (const session of data.liveClasses) {
    records.push({
      kind: "live-class",
      id: session.id,
      title: session.title,
      subtitle: session.courseId ? `Course ${session.courseId}` : "",
      tag: session.status,
      keywords: [session.status],
    });
  }

  for (const assignment of data.assignments) {
    records.push({
      kind: "assignment",
      id: assignment.id,
      title: assignment.title,
      subtitle: assignment.courseTitle || "",
      tag: assignment.status,
      keywords: [assignment.courseTitle, assignment.status],
    });
  }

  for (const quiz of data.quizzes) {
    records.push({
      kind: "quiz",
      id: quiz.id,
      title: quiz.title,
      subtitle: quiz.courseTitle || "",
      tag: quiz.status,
      keywords: [quiz.courseTitle, quiz.status],
    });
  }

  return records;
}

export const FUSE_OPTIONS: IFuseOptions<SearchRecord> = {
  isCaseSensitive: false,
  includeScore: true,
  includeMatches: true,
  ignoreLocation: true,
  threshold: 0.4,
  minMatchCharLength: 2,
  shouldSort: true,
  keys: [
    { name: "title", weight: 0.6 },
    { name: "subtitle", weight: 0.25 },
    { name: "keywords", weight: 0.3 },
    { name: "tag", weight: 0.1 },
  ],
};

let hydrated = false;
let hydrating: Promise<void> | null = null;

/**
 * Ensures the stores backing the global search are loaded exactly once,
 * even when multiple search instances mount (desktop + mobile) or the
 * component remounts. Failed loaders are swallowed so one bad request
 * never blocks the search UI.
 */
export function hydrateTeacherSearch(loaders: Array<() => Promise<void>>): void {
  if (hydrated) return;
  if (!hydrating) {
    hydrating = Promise.all(loaders.map((loader) => loader().catch(() => undefined))).then(
      () => {
        hydrated = true;
        hydrating = null;
      },
    );
  }
}
