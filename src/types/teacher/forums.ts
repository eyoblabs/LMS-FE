/**
 * Course forum types (threads + posts).
 * Mirrors apps/forums serializers in the backend.
 */

export interface ForumAuthor {
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  fullName: string;
  role?: string;
}

export interface ForumThreadSummary {
  id: string;
  courseId: string;
  title: string;
  author: ForumAuthor | null;
  isPinned: boolean;
  isLocked: boolean;
  postCount: number;
  lastActivityAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ForumPostItem {
  id: string;
  threadId: string;
  author: ForumAuthor | null;
  body: string;
  isEdited: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ForumThreadPayload {
  title: string;
  body: string;
}
