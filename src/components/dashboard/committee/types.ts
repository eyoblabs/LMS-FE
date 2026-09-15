export type CommitteeView =
  | "dashboard"
  | "review-queue"
  | "approval-workflow"
  | "review-interface"
  | "publishing"
  | "live-classes"
  | "discussions"
  | "teacher-verification"
  | "analytics"
  | "audit-trail"
  | "notifications";

export type SubmissionStatus =
  | "pending"
  | "under-review"
  | "needs-revision"
  | "approved"
  | "rejected"
  | "scheduled"
  | "published";

export type ContentKind =
  | "Course"
  | "Manuscript"
  | "Lesson"
  | "Module"
  | "Assignment"
  | "Quiz";

/** @deprecated use ContentKind */
export type SubmissionKind = ContentKind;

export interface CommitteeStat {
  id: string;
  label: string;
  value: number;
  hint: string;
  accent: string;
}

export interface CommitteeSubmission {
  id: string;
  title: string;
  author: string;
  topic: string;
  kind: ContentKind;
  status: Extract<SubmissionStatus, "pending" | "under-review">;
}

export interface QueueItem {
  id: string;
  title: string;
  author: string;
  topic: string;
  kind: ContentKind;
  status: Extract<SubmissionStatus, "pending" | "under-review">;
  time: string;
  note?: string;
  revisionCount?: number;
}

export interface WorkflowCard {
  id: string;
  title: string;
  author: string;
  kind: ContentKind;
  status: SubmissionStatus;
  initials: string;
}

export interface LiveClassRequest {
  id: string;
  title: string;
  instructor: string;
  dateLabel: string;
}

export interface WorkflowStage {
  id: string;
  label: string;
  count: number;
  color: string;
  selected?: boolean;
}

export interface AuditEntry {
  id: string;
  action: string;
  actor: string;
  time: string;
  tone: "success" | "warning" | "danger";
}

export interface NavItem {
  view: CommitteeView;
  label: string;
  href: string;
  badge?: number;
}

export interface NavGroup {
  id: string;
  label: string;
  items: NavItem[];
}

export interface TeacherMessage {
  id: string;
  author: string;
  time: string;
  body: string;
}

export interface PublishReadyItem {
  id: string;
  title: string;
  kind: ContentKind;
  author: string;
  reviewer: string;
}

export interface PublishListedItem {
  id: string;
  title: string;
  meta: string;
  statusLabel: string;
  statusTone: "scheduled" | "published";
}
