export type DiscussionStatus =
  | "active"
  | "flagged"
  | "locked"
  | "under_review"
  | "resolved"
  | "deleted";

export type DiscussionFilter =
  | "all"
  | "reported"
  | "locked"
  | "under_review"
  | "resolved";

export type FlagReason =
  | "doctrinal_dispute"
  | "inappropriate"
  | "spam"
  | "off_topic"
  | "other";

export type ModerationAction =
  | "lock"
  | "unlock"
  | "pin"
  | "unpin"
  | "dismiss"
  | "resolve"
  | "delete";

export interface DiscussionAuthor {
  id: string;
  name: string;
  role: string;
  avatar: string | null;
}

export interface DiscussionFlag {
  reason: FlagReason;
  reportedBy: string;
  reportedAt: string;
  details?: string;
}

export interface DiscussionItem {
  id: string;
  title: string;
  contentSnippet: string;
  category: string;
  status: DiscussionStatus;
  isPinned: boolean;
  author: DiscussionAuthor;
  reportCount: number;
  flags: DiscussionFlag[];
  replyCount: number;
  viewCount: number;
  createdAt: string;
  lastActivityAt: string;
  moderationNotes?: string | null;
}

export interface ModerationActionPayload {
  action: ModerationAction;
  notes: string;
}

export interface DiscussionsResponse {
  results: DiscussionItem[];
  total: number;
  counts: {
    all: number;
    reported: number;
    locked: number;
    underReview: number;
    resolved: number;
  };
}
