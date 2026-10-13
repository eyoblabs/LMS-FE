import { ModerationItemStatus } from "./queue";

export interface ReviewCurriculumModule {
  id: string;
  title: string;
  lessonsCount: number;
}

export interface ReviewItemDetail {
  id: string;
  title: string;
  category: string;
  contentTypeName: string;
  objectId: string;
  status: ModerationItemStatus;
  isUrgent: boolean;
  requesterName: string;
  authorAvatar: string | null;
  reviewerName: string | null;
  createdAt: string;
  description: string;
  objectives: string[];
  manuscriptUrl: string | null;
  mediaUrl: string | null;
  mediaType: "video" | "audio" | null;
  curriculumModules: ReviewCurriculumModule[];
  digitalSignature: string | null;
  reviewNotes: string | null;
}

export interface RawReviewDetail {
  id: string;
  title?: string;
  category?: string;
  content_type_name?: string;
  contentTypeName?: string;
  object_id?: string;
  objectId?: string;
  status?: string;
  is_urgent?: boolean;
  isUrgent?: boolean;
  requester_name?: string;
  requesterName?: string;
  author_avatar?: string | null;
  authorAvatar?: string | null;
  reviewer_name?: string | null;
  reviewerName?: string | null;
  created_at?: string;
  createdAt?: string;
  description?: string;
  objectives?: string[];
  manuscript_url?: string | null;
  manuscriptUrl?: string | null;
  media_url?: string | null;
  mediaUrl?: string | null;
  media_type?: "video" | "audio" | null;
  mediaType?: "video" | "audio" | null;
  curriculum_modules?: { id: string; title: string; lessons_count?: number; lessonsCount?: number }[];
  digital_signature?: string | null;
  digitalSignature?: string | null;
  review_notes?: string | null;
  reviewNotes?: string | null;
}

export interface DoctrinalCriteria {
  christology: boolean;
  patristics: boolean;
  liturgy: boolean;
  moral: boolean;
}

export function parseReviewDetail(raw: RawReviewDetail): ReviewItemDetail {
  return {
    id: raw.id,
    title: raw.title || "Untitled Submission",
    category: raw.category || "Theology & Liturgy",
    contentTypeName: raw.content_type_name || raw.contentTypeName || "Course",
    objectId: raw.object_id || raw.objectId || raw.id,
    status: (raw.status as ModerationItemStatus) || "pending",
    isUrgent: Boolean(raw.is_urgent ?? raw.isUrgent),
    requesterName: raw.requester_name || raw.requesterName || "Scholar",
    authorAvatar: raw.author_avatar || raw.authorAvatar || null,
    reviewerName: raw.reviewer_name || raw.reviewerName || null,
    createdAt: raw.created_at || raw.createdAt || new Date().toISOString(),
    description: raw.description || "Course materials submitted for theological review.",
    objectives: Array.isArray(raw.objectives) && raw.objectives.length > 0
      ? raw.objectives
      : [
          "Exposition of Orthodox Tewahedo theological principles",
          "Scriptural and patristic textual verification",
          "Traditional Ge'ez recitation fidelity",
        ],
    manuscriptUrl: raw.manuscript_url || raw.manuscriptUrl || null,
    mediaUrl: raw.media_url || raw.mediaUrl || null,
    mediaType: raw.media_type || raw.mediaType || (raw.media_url ? "video" : null),
    curriculumModules: (raw.curriculum_modules || []).map((m) => ({
      id: m.id,
      title: m.title,
      lessonsCount: Number(m.lessons_count ?? m.lessonsCount ?? 1),
    })),
    digitalSignature: raw.digital_signature || raw.digitalSignature || null,
    reviewNotes: raw.review_notes || raw.reviewNotes || null,
  };
}
