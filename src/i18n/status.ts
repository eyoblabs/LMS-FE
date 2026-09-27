import {
  CalendarEventType,
  CourseProgressStatus,
  LiveClassStatusBadge,
  LiveClassTab,
  StudentCourseStatus,
  StudentSubmissionStatus,
} from "@/types/student";
import { AdminTableRecord } from "@/types/admin";
import { AdminCourse, CourseStatus } from "@/types/admin/courses";
import { CurriculumStatus as AdminCurriculumStatus } from "@/types/admin/academics";
import { AcademicCategory } from "@/types/admin/category";

type AcademicCategoryStatus = AcademicCategory["status"];
import { TranslationKey } from "./types";

type CurriculumStatus = "in_progress" | "locked" | "completed";

/** `CourseStatus` is a fixed backend enum — map it, never compare translated text. */
export const COURSE_STATUS_KEY: Record<CourseStatus, TranslationKey> = {
  Published: "adminStatus.published",
  "In Review": "adminStatus.inReview",
  Approved: "adminStatus.approved",
  Draft: "adminStatus.draft",
  Archived: "adminStatus.archived",
};

/** The toolbar "All" pill is a UI-only filter value, not a backend status. */
export const COURSE_STATUS_FILTER_KEY: Record<CourseStatus | "All", TranslationKey> = {
  All: "adminCourses.allStatuses",
  ...COURSE_STATUS_KEY,
};

export type CourseReviewStatus = AdminCourse["reviewStatus"];

export const COURSE_REVIEW_STATUS_KEY: Record<CourseReviewStatus, TranslationKey> = {
  approved: "adminCourses.theologicallyApproved",
  in_review: "adminStatus.inReview",
  not_submitted: "adminCourses.draftPending",
};

/** `LiveClassStatusBadge` is a fixed backend enum — map it, never compare translated text. */
export const LIVE_CLASS_BADGE_KEY: Record<LiveClassStatusBadge, TranslationKey> = {
  "STARTING SOON": "studentLiveClasses.badgeStartingSoon",
  UPCOMING: "studentLiveClasses.badgeUpcoming",
  "LIVE NOW": "studentLiveClasses.badgeLiveNow",
  COMPLETED: "studentLiveClasses.badgeCompleted",
};

export const LIVE_CLASS_TAB_KEY: Record<LiveClassTab, TranslationKey> = {
  upcoming: "studentLiveClasses.tabUpcoming",
  live: "studentLiveClasses.tabLive",
  completed: "studentLiveClasses.tabCompleted",
};

export const LIVE_CLASS_TAB_EMPTY_KEY: Record<LiveClassTab, TranslationKey> = {
  upcoming: "studentLiveClasses.emptyUpcoming",
  live: "studentLiveClasses.emptyLive",
  completed: "studentLiveClasses.emptyCompleted",
};

export const CALENDAR_EVENT_TYPE_KEY: Record<CalendarEventType, TranslationKey> = {
  class: "studentCalendar.typeClass",
  assignment: "studentCalendar.typeAssignment",
  assessment: "studentCalendar.typeAssessment",
  event: "studentCalendar.typeEvent",
};

export const CURRICULUM_STATUS_KEY: Record<CurriculumStatus, TranslationKey> = {
  in_progress: "studentStatus.curriculumInProgress",
  locked: "studentStatus.curriculumLocked",
  completed: "studentStatus.curriculumCompleted",
};

/** `AcademicCategory["status"]` is backend-fixed — map it, never translate at the call site. */
export const CATEGORY_STATUS_KEY: Record<
  AcademicCategoryStatus,
  TranslationKey
> = {
  Active: "adminStatus.active",
  Inactive: "adminStatus.inactive",
  Archived: "adminStatus.archived",
};

/** The admin curriculum lifecycle enum is backend-fixed — map it, never translate at the call site. */
export const CURRICULUM_LIFECYCLE_KEY: Record<
  AdminCurriculumStatus,
  TranslationKey
> = {
  Active: "adminStatus.active",
  Draft: "adminStatus.draft",
  Review: "adminStatus.inReview",
  Archived: "adminStatus.archived",
};

/** The toolbar "All" pill is a UI-only filter value, not a backend status. */
export const CURRICULUM_LIFECYCLE_FILTER_KEY: Record<
  AdminCurriculumStatus | "All",
  TranslationKey
> = {
  All: "adminCurriculum.allStatuses",
  ...CURRICULUM_LIFECYCLE_KEY,
};

export const COURSE_PROGRESS_STATUS_KEY: Record<CourseProgressStatus, TranslationKey> = {
  in_progress: "studentStatus.courseInProgress",
  not_started: "studentStatus.courseNotStarted",
  completed: "studentStatus.courseCompleted",
};

export const STUDENT_COURSE_STATUS_KEY: Record<StudentCourseStatus, TranslationKey> = {
  in_progress: "studentStatus.courseInProgress",
  completed: "studentStatus.courseCompleted",
  dropped: "studentStatus.courseDropped",
};

export const SUBMISSION_STATUS_KEY: Record<StudentSubmissionStatus, TranslationKey> = {
  Pending: "studentStatus.submissionPending",
  Submitted: "studentStatus.submissionSubmitted",
  Graded: "studentStatus.submissionGraded",
  Late: "studentStatus.submissionLate",
  Missed: "studentStatus.submissionMissed",
};

export const AVAILABILITY_STATUS_KEY = {
  Available: "studentStatus.availabilityAvailable",
  Completed: "studentStatus.availabilityCompleted",
  Locked: "studentStatus.availabilityLocked",
} as const satisfies Record<"Available" | "Completed" | "Locked", TranslationKey>;

export const SESSION_STATUS_KEY = {
  Upcoming: "studentStatus.sessionUpcoming",
  Live: "studentStatus.sessionLive",
  Ended: "studentStatus.sessionEnded",
} as const satisfies Record<"Upcoming" | "Live" | "Ended", TranslationKey>;

export const ATTENDANCE_STATUS_KEY = {
  Present: "studentStatus.attendancePresent",
  Late: "studentStatus.attendanceLate",
  Absent: "studentStatus.attendanceAbsent",
  Excused: "studentStatus.attendanceExcused",
} as const satisfies Record<"Present" | "Late" | "Absent" | "Excused", TranslationKey>;

/** `AdminTableRecord["status"]` is a fixed backend enum — map it, never translate at the call site. */
export const ADMIN_RECORD_STATUS_KEY: Record<
  AdminTableRecord["status"],
  TranslationKey
> = {
  Active: "adminStatus.active",
  Pending: "adminStatus.pending",
  Suspended: "adminStatus.suspended",
  Review: "adminStatus.inReview",
};

/**
 * Resolves a translation key for a status union, falling back to the raw
 * value so an unexpected backend status stays visible instead of vanishing.
 */
export function statusKey<K extends string>(
  map: Record<K, TranslationKey>,
  value: K | string | null | undefined,
  fallback: TranslationKey
): TranslationKey {
  if (value === null || value === undefined) return fallback;
  return map[value as K] ?? fallback;
}
