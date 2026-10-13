export type LiveQuestionStatus = "pending" | "answering" | "answered" | "rejected";

export interface LiveQuestionItem {
  id: string;
  sessionId: string;
  studentName: string;
  studentEmail?: string;
  studentAvatar?: string | null;
  text: string;
  status: LiveQuestionStatus;
  upvotes: number;
  createdAt: string;
}

export interface RawLiveQuestionItem {
  id: string;
  session?: string;
  session_id?: string;
  student?: {
    id: string;
    first_name?: string;
    last_name?: string;
    full_name?: string;
    email?: string;
    avatar?: string | null;
  };
  text: string;
  status: LiveQuestionStatus;
  upvotes?: number;
  created_at?: string;
  createdAt?: string;
}

export function parseLiveQuestion(raw: RawLiveQuestionItem): LiveQuestionItem {
  const studentName =
    raw.student?.full_name ||
    (raw.student?.first_name ? `${raw.student.first_name} ${raw.student.last_name || ""}`.trim() : "") ||
    raw.student?.email ||
    "Student";

  return {
    id: raw.id,
    sessionId: raw.session || raw.session_id || "",
    studentName,
    studentEmail: raw.student?.email,
    studentAvatar: raw.student?.avatar || null,
    text: raw.text,
    status: raw.status || "pending",
    upvotes: raw.upvotes ?? 0,
    createdAt: raw.createdAt || raw.created_at || new Date().toISOString(),
  };
}
