export interface GemgamiDashboardStats {
  pendingCount: number;
  underReviewCount: number;
  approvedToday: number;
  rejectedToday: number;
  urgentCount: number;
  totalReviewed: number;
  teacherRequests: number;
  submittedToday: number;
}

export interface ActivityPoint {
  day: string;
  approved: number;
  inReview: number;
}

export interface GemgamiSubmissionItem {
  id: string;
  title: string;
  category: string;
  contentTypeName: string;
  status: string;
  isUrgent: boolean;
  requesterName: string;
  authorAvatar: string | null;
  createdAt: string;
}

export interface GemgamiLiveClassRequest {
  id: string;
  title: string;
  instructor: string;
  scheduledAt: string;
  status: string;
}

export interface GemgamiDashboardData {
  stats: GemgamiDashboardStats;
  urgentItems: GemgamiSubmissionItem[];
  todaySubmissions: GemgamiSubmissionItem[];
  liveClassRequests: GemgamiLiveClassRequest[];
  activity: ActivityPoint[];
}

export interface RawDashboardStats {
  pending_count?: number;
  pendingCount?: number;
  pendingReviews?: number;
  under_review_count?: number;
  underReviewCount?: number;
  underReview?: number;
  approved_today?: number;
  approvedToday?: number;
  rejected_today?: number;
  rejectedToday?: number;
  urgent_count?: number;
  urgentCount?: number;
  total_reviewed?: number;
  totalReviewed?: number;
  teacherRequests?: number;
  teacher_requests?: number;
  submittedToday?: number;
  submitted_today?: number;
}

export interface RawSubmissionItem {
  id: string;
  title?: string;
  category?: string;
  content_type_name?: string;
  contentTypeName?: string;
  status?: string;
  is_urgent?: boolean;
  isUrgent?: boolean;
  requester_name?: string;
  requesterName?: string;
  author_avatar?: string | null;
  authorAvatar?: string | null;
  created_at?: string;
  createdAt?: string;
  submitted_at?: string;
  author?: { name?: string; avatar?: string | null };
}

export interface RawLiveClassRequest {
  id: string;
  title?: string;
  instructor?: string;
  teacherName?: string;
  scheduled_at?: string;
  scheduledAt?: string;
  scheduledDate?: string;
  scheduled_time?: string;
  status?: string;
}

export interface RawDashboardResponse {
  stats?: RawDashboardStats;
  urgent_items?: RawSubmissionItem[];
  urgentItems?: RawSubmissionItem[];
  requires_input?: RawSubmissionItem[];
  today_submissions?: RawSubmissionItem[];
  todaySubmissions?: RawSubmissionItem[];
  live_class_requests?: RawLiveClassRequest[];
  liveClassRequests?: RawLiveClassRequest[];
  upcoming_live_classes?: RawLiveClassRequest[];
}

export function parseSubmissionItem(raw: RawSubmissionItem): GemgamiSubmissionItem {
  return {
    id: raw.id,
    title: raw.title || "Untitled Submission",
    category: raw.category || "General",
    contentTypeName: raw.content_type_name || raw.contentTypeName || "course",
    status: raw.status || "pending",
    isUrgent: Boolean(raw.is_urgent ?? raw.isUrgent),
    requesterName:
      raw.requester_name || raw.requesterName || raw.author?.name || "Teacher",
    authorAvatar:
      raw.author_avatar || raw.authorAvatar || raw.author?.avatar || null,
    createdAt: raw.created_at || raw.createdAt || raw.submitted_at || new Date().toISOString(),
  };
}

export function parseLiveClassRequest(raw: RawLiveClassRequest): GemgamiLiveClassRequest {
  return {
    id: raw.id,
    title: raw.title || "Live Seminar",
    instructor: raw.instructor || raw.teacherName || "Instructor",
    scheduledAt:
      raw.scheduled_at || raw.scheduledAt || raw.scheduledDate || raw.scheduled_time || new Date().toISOString(),
    status: raw.status || "pending",
  };
}

export function parseDashboardData(raw: RawDashboardResponse): GemgamiDashboardData {
  const stats = raw.stats || {};
  const todayRaw = raw.today_submissions || raw.todaySubmissions || [];
  const parsedSubmissions = todayRaw.map(parseSubmissionItem);

  const urgentRaw = raw.urgent_items || raw.urgentItems || raw.requires_input || [];
  const parsedUrgent =
    urgentRaw.length > 0
      ? urgentRaw.map(parseSubmissionItem)
      : parsedSubmissions.filter((item) => item.isUrgent || item.status === "pending");

  const liveRaw =
    raw.live_class_requests || raw.liveClassRequests || raw.upcoming_live_classes || [];

  const activityRaw = (raw as Record<string, unknown>).activity as ActivityPoint[] | undefined;

  return {
    stats: {
      pendingCount: Number(stats.pendingReviews ?? stats.pending_count ?? stats.pendingCount ?? 0),
      underReviewCount: Number(stats.underReview ?? stats.under_review_count ?? stats.underReviewCount ?? 0),
      approvedToday: Number(stats.approved_today ?? stats.approvedToday ?? 0),
      rejectedToday: Number(stats.rejected_today ?? stats.rejectedToday ?? 0),
      urgentCount: Number(stats.urgent_count ?? stats.urgentCount ?? parsedUrgent.length),
      totalReviewed: Number(stats.total_reviewed ?? stats.totalReviewed ?? 0),
      teacherRequests: Number(stats.teacherRequests ?? stats.teacher_requests ?? 0),
      submittedToday: Number(stats.submittedToday ?? stats.submitted_today ?? 0),
    },
    urgentItems: parsedUrgent,
    todaySubmissions: parsedSubmissions,
    liveClassRequests: liveRaw.map(parseLiveClassRequest),
    activity: activityRaw || [],
  };
}
