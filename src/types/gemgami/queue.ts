export type ModerationItemStatus = "pending" | "under_review" | "approved" | "rejected";

export type ModerationContentType =
  | "all"
  | "course"
  | "lesson"
  | "module"
  | "assignment"
  | "quiz"
  | "manuscript";

export interface ReviewQueueItem {
  id: string;
  title: string;
  category: string;
  contentTypeName: string;
  objectId: string;
  isUrgent: boolean;
  status: ModerationItemStatus;
  requesterName: string;
  authorAvatar: string | null;
  reviewerName: string | null;
  createdAt: string;
}

export interface ReviewQueueCounts {
  all: number;
  pending: number;
  under_review: number;
  course: number;
  lesson: number;
  module: number;
  assignment: number;
  quiz: number;
  manuscript: number;
}

export interface RawQueueItem {
  id: string;
  title?: string;
  category?: string;
  content_type_name?: string;
  contentTypeName?: string;
  object_id?: string;
  objectId?: string;
  is_urgent?: boolean;
  isUrgent?: boolean;
  status?: string;
  requester_name?: string;
  requesterName?: string;
  author_avatar?: string | null;
  authorAvatar?: string | null;
  reviewer_name?: string | null;
  reviewerName?: string | null;
  digital_signature?: string;
  digitalSignature?: string;
  review_notes?: string;
  reviewNotes?: string;
  reviewed_at?: string;
  reviewedAt?: string;
  updated_at?: string;
  updatedAt?: string;
  created_at?: string;
  createdAt?: string;
}

export interface RawQueueCounts {
  all?: number;
  pending?: number;
  under_review?: number;
  course?: number;
  courses?: number;
  lesson?: number;
  lessons?: number;
  module?: number;
  modules?: number;
  assignment?: number;
  assignments?: number;
  quiz?: number;
  quizzes?: number;
  manuscript?: number;
  manuscripts?: number;
}

export function parseQueueItem(raw: RawQueueItem): ReviewQueueItem {
  return {
    id: raw.id,
    title: raw.title || "Untitled Submission",
    category: raw.category || "General",
    contentTypeName: raw.content_type_name || raw.contentTypeName || "course",
    objectId: raw.object_id || raw.objectId || raw.id,
    isUrgent: Boolean(raw.is_urgent ?? raw.isUrgent),
    status: (raw.status as ModerationItemStatus) || "pending",
    requesterName: raw.requester_name || raw.requesterName || "Scholar",
    authorAvatar: raw.author_avatar || raw.authorAvatar || null,
    reviewerName: raw.reviewer_name || raw.reviewerName || null,
    createdAt: raw.created_at || raw.createdAt || new Date().toISOString(),
  };
}

export function parseQueueCounts(raw: RawQueueCounts): ReviewQueueCounts {
  return {
    all: Number(raw.all ?? 0),
    pending: Number(raw.pending ?? 0),
    under_review: Number(raw.under_review ?? 0),
    course: Number(raw.course ?? raw.courses ?? 0),
    lesson: Number(raw.lesson ?? raw.lessons ?? 0),
    module: Number(raw.module ?? raw.modules ?? 0),
    assignment: Number(raw.assignment ?? raw.assignments ?? 0),
    quiz: Number(raw.quiz ?? raw.quizzes ?? 0),
    manuscript: Number(raw.manuscript ?? raw.manuscripts ?? 0),
  };
}
