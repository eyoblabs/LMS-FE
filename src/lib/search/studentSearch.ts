import { type IFuseOptions } from "fuse.js";
import {
  SearchRecord,
  StudentSearchSourceData,
  STATIC_PAGES,
} from "./studentSearchTypes";

export * from "./studentSearchTypes";

export function buildStudentSearchRecords(data: StudentSearchSourceData): SearchRecord[] {
  const records: SearchRecord[] = [...STATIC_PAGES];
  const seenCourseIds = new Set<string>();

  if (data.dashboardData?.continueLearning) {
    const c = data.dashboardData.continueLearning;
    seenCourseIds.add(c.courseId);
    records.push({
      kind: "course",
      id: c.courseId,
      title: c.courseTitle,
      subtitle: c.programName || `${c.completedLessons}/${c.totalLessons} Lessons`,
      url: `/dashboard/courses/${c.courseId}`,
      tag: `${c.progressPercent}%`,
      keywords: [c.courseTitle, c.programName || "", "course", "lesson"],
    });
  }

  if (data.courses) {
    for (const c of data.courses) {
      if (!seenCourseIds.has(c.id)) {
        seenCourseIds.add(c.id);
        records.push({
          kind: "course",
          id: c.id,
          title: c.title,
          subtitle: c.teacherName || c.category || "Course",
          url: `/dashboard/courses/${c.id}`,
          tag: c.progressPercentage !== undefined ? `${c.progressPercentage}%` : "Enrolled",
          keywords: [c.title, c.teacherName || "", c.category || "", "enrolled"],
        });
      }
    }
  }

  if (data.dashboardData?.programProgress?.programName) {
    const progName = data.dashboardData.programProgress.programName;
    records.push({
      kind: "program",
      id: "active-program",
      title: progName,
      subtitle: "Active Academic Program",
      url: "/dashboard/programs",
      tag: "Program",
      keywords: [progName, "program", "curriculum", "theology"],
    });
  }

  if (data.assignments) {
    for (const a of data.assignments) {
      records.push({
        kind: "assignment",
        id: a.id,
        title: a.title,
        subtitle: a.statusLabel,
        url: "/dashboard/assignments",
        tag: a.statusLabel || "Assignment",
        keywords: [a.title, a.statusLabel, "assignment"],
      });
    }
  }

  if (data.assessments) {
    for (const a of data.assessments) {
      records.push({
        kind: "assessment",
        id: a.id,
        title: a.title,
        subtitle: `${a.questionCount} Questions · ${a.timeLimitMinutes} min`,
        url: "/dashboard/assessments",
        tag: a.moduleLabel || "Quiz",
        keywords: [a.title, a.moduleLabel || "", a.subtitle || "", "quiz", "assessment"],
      });
    }
  }

  if (data.liveClasses) {
    for (const lc of data.liveClasses) {
      records.push({
        kind: "live-class",
        id: lc.id,
        title: lc.title,
        subtitle: `${lc.teacherName} · ${lc.scheduledTimeLabel}`,
        url: "/dashboard/live-classes",
        tag: lc.statusBadge || "Live",
        keywords: [lc.title, lc.teacherName, lc.moduleSubtitle || "", "live"],
      });
    }
  }

  return records;
}

export const STUDENT_FUSE_OPTIONS: IFuseOptions<SearchRecord> = {
  keys: [
    { name: "title", weight: 0.5 },
    { name: "keywords", weight: 0.3 },
    { name: "subtitle", weight: 0.2 },
  ],
  threshold: 0.35,
  includeMatches: true,
  ignoreLocation: true,
  minMatchCharLength: 2,
};
