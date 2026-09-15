import type {
  AnalyticsBar,
  AuditLogEntry,
  DiscussionReport,
  LiveClassRow,
  MetricCard,
  NotificationItem,
  ReviewerStat,
  TeacherApplication,
} from "./moderation-types";

export const LIVE_CLASS_METRICS: MetricCard[] = [
  { id: "total", label: "Total Requests", value: 5 },
  { id: "pending", label: "Pending", value: 3, tone: "pending" },
  { id: "approved", label: "Approved", value: 1, tone: "success" },
  { id: "rejected", label: "Rejected", value: 1, tone: "danger" },
];

export const LIVE_CLASS_ROWS: LiveClassRow[] = [
  {
    id: "lc1",
    title: "Qene Composition, Module 4",
    teacher: "Dawit Tesfaye",
    initials: "DT",
    scheduled: "Jul 30 at 10:00 AM",
    attendees: 42,
    status: "approved",
  },
  {
    id: "lc2",
    title: "Ge'ez Language – Advanced Grammar",
    teacher: "Hiwot Alemu",
    initials: "HA",
    scheduled: "Jul 31 at 09:00 AM",
    attendees: 28,
    status: "pending",
  },
  {
    id: "lc3",
    title: "Ethiopian Iconography Techniques",
    teacher: "Almaz Bekele",
    initials: "AB",
    scheduled: "Aug 1 at 02:00 PM",
    attendees: 15,
    status: "pending",
  },
  {
    id: "lc4",
    title: "Anaphora Recitation Practice",
    teacher: "Solomon Hailu",
    initials: "SH",
    scheduled: "Jul 30 at 04:00 PM",
    attendees: 33,
    status: "rejected",
  },
  {
    id: "lc5",
    title: "Church Music – Zema Workshop",
    teacher: "Mekdes Tadesse",
    initials: "MT",
    scheduled: "Aug 2 at 10:00 AM",
    attendees: 56,
    status: "pending",
  },
];

export const DISCUSSION_METRICS: MetricCard[] = [
  { id: "open", label: "Open Reports", value: 2, tone: "danger" },
  { id: "spam", label: "Spam Reports", value: 1, tone: "warning" },
  { id: "resolved", label: "Resolved", value: 1, tone: "success" },
  { id: "dismissed", label: "Dismissed", value: 1, tone: "muted" },
];

export const DISCUSSION_REPORTS: DiscussionReport[] = [
  {
    id: "d1",
    category: "Inappropriate",
    status: "Open",
    quote: "This contradicts what Father Tadesse taught. The fasting rules are different.",
    author: "Anon_User_449",
    thread: "Ethiopian Orthodox Fasting Guide",
    reporter: "Selam_K",
    date: "2026-07-30",
    reason: "Contains theologically inaccurate information.",
  },
  {
    id: "d2",
    category: "Spam",
    status: "Open",
    quote: "Buy cheap Ge'ez textbooks at amazing prices!! Click here now!!!",
    author: "MarketBot99",
    thread: "Ge'ez Script Writing",
    reporter: "Dawit_T",
    date: "2026-07-30",
    reason: "Promotional spam content.",
  },
  {
    id: "d3",
    category: "Inappropriate",
    status: "Resolved",
    quote: "This module is completely wrong about the Council of Chalcedon.",
    author: "TruthSeeker21",
    thread: "Church Councils — Module 2",
    reporter: "Abeba_L",
    date: "2026-07-29",
    reason: "Spreading misinformation about Church doctrine.",
  },
  {
    id: "d4",
    category: "Off-Topic",
    status: "Dismissed",
    quote: "Can anyone recommend good restaurants in Addis?",
    author: "StudentUser_77",
    thread: "Liturgical Calendar",
    reporter: "Teacher_Selamawit",
    date: "2026-07-29",
    reason: "Completely off-topic content.",
  },
];

export const TEACHER_METRICS: MetricCard[] = [
  { id: "pending", label: "Pending Verification", value: 2, tone: "pending" },
  { id: "verified", label: "Verified Teachers", value: 1, tone: "success" },
  { id: "rejected", label: "Rejected", value: 1, tone: "danger" },
];

export const TEACHER_APPLICATIONS: TeacherApplication[] = [
  {
    id: "t1",
    name: "Biruk Mengistu",
    email: "biruk.mengistu@gubae.edu.et",
    initials: "BM",
    status: "pending",
    subjects: ["Theology", "Church History"],
    credentials: "M.Div. Holy Trinity Seminary, 2020",
    requestedAt: "2026-07-29 09:00",
  },
  {
    id: "t2",
    name: "Rahel Woldemichael",
    email: "rahel.w@gubae.edu.et",
    initials: "RW",
    status: "pending",
    subjects: ["Ge'ez Language", "Qene"],
    credentials: "B.A. Addis Ababa University, Amharic & Ge'ez, 2018",
    requestedAt: "2026-07-28 14:30",
  },
  {
    id: "t3",
    name: "Henok Girma",
    email: "henok.girma@gubae.edu.et",
    initials: "HG",
    status: "verified",
    subjects: ["Ethiopian Music", "Liturgy"],
    credentials: "Diploma, Debre Libanos Mahlet School, 2019",
    requestedAt: "2026-07-27 10:00",
    reviewedBy: "Abebe Kebede",
  },
  {
    id: "t4",
    name: "Sara Hailu",
    email: "sara.hailu@gubae.edu.et",
    initials: "SH",
    status: "rejected",
    subjects: ["Sacred Art", "Iconography"],
    credentials: "Certificate, EO Art Institute, Addis Ababa, 2021",
    requestedAt: "2026-07-26 15:00",
    reviewedBy: "Tigist Haile",
  },
];

export const ANALYTICS_KPIS: MetricCard[] = [
  { id: "reviewed", label: "Total Reviewed", value: 7 },
  { id: "rate", label: "Approval Rate", value: 17, hint: "Approved or published" },
  { id: "revisions", label: "Avg Revisions", value: 0.6, hint: "Per submission" },
  { id: "time", label: "Avg Review Time", value: 1.1, hint: "Submission to decision" },
];

export const SUBMISSIONS_BY_TYPE: AnalyticsBar[] = [
  { label: "Course", value: 2, color: "#556B3A" },
  { label: "Lesson", value: 3, color: "#3B82F6" },
  { label: "Module", value: 3, color: "#8B5CF6" },
  { label: "Assignment", value: 1, color: "#E07A3D" },
  { label: "Quiz", value: 1, color: "#C45B8C" },
  { label: "Manuscript", value: 2, color: "#2A9D8F" },
];

export const WORKFLOW_DISTRIBUTION: AnalyticsBar[] = [
  { label: "Pending", value: 5, color: "#D9A441" },
  { label: "Under Review", value: 2, color: "#3B82F6" },
  { label: "Needs Revision", value: 1, color: "#E07A3D" },
  { label: "Approved", value: 1, color: "#22A06B" },
  { label: "Rejected", value: 1, color: "#E24B4A" },
  { label: "Scheduled", value: 1, color: "#8B5CF6" },
  { label: "Published", value: 1, color: "#2A9D8F" },
];

export const REVIEWER_STATS: ReviewerStat[] = [
  { name: "Abebe Kebede", initials: "AK", total: 6, approved: 4, rejected: 1, avgTime: "1.2 days" },
  { name: "Tigist Haile", initials: "TH", total: 4, approved: 2, rejected: 0, avgTime: "0.9 days" },
];

export const AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: "a1",
    action: "Published course",
    target: "Anaphora of the Apostles – Deep Study",
    actor: "Abebe Kebede",
    time: "Today · 11:30",
    comment: "Cleared final theological review.",
    tone: "success",
  },
  {
    id: "a2",
    action: "Requested revision",
    target: "Ge'ez Script Writing – Lesson 7",
    actor: "Tigist Haile",
    time: "Today · 10:45",
    comment: "Need clearer orthography examples.",
    tone: "warning",
  },
  {
    id: "a3",
    action: "Verified teacher",
    target: "Henok Girma",
    actor: "Abebe Kebede",
    time: "Today · 09:45",
    comment: "Credentials confirmed with seminary.",
    tone: "success",
  },
  {
    id: "a4",
    action: "Rejected submission",
    target: "Ethiopian Orthodox Fasting Guide",
    actor: "Abebe Kebede",
    time: "Today · 09:12",
    comment: "Doctrinal inconsistencies unresolved.",
    tone: "danger",
  },
  {
    id: "a5",
    action: "Approved course",
    target: "Ethiopian Orthodox Christology Quiz",
    actor: "Abebe Kebede",
    time: "Yesterday · 16:20",
    comment: "Ready for publishing queue.",
    tone: "success",
  },
  {
    id: "a6",
    action: "Scheduled publication",
    target: "Debre Libanos History – Assignment",
    actor: "Tigist Haile",
    time: "Yesterday · 14:05",
    comment: "Queued for Aug 1, 09:00.",
    tone: "info",
  },
  {
    id: "a7",
    action: "Deleted spam post",
    target: "Discussion in Ge'ez Script Writing",
    actor: "Tigist Haile",
    time: "Yesterday · 11:18",
    comment: "Promotional spam removed.",
    tone: "danger",
  },
];

export const NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    kind: "system",
    unread: true,
    title: "New submission requires urgent review",
    body: "Manuscript Transcription submitted by Mekdes Tadesse is waiting in the queue.",
    time: "7 min ago",
  },
  {
    id: "n2",
    kind: "teacher",
    unread: true,
    title: "Selamawit Girma replied to your annotation",
    body: "Updated feast day count and added a Fetha Nagast citation.",
    time: "22 min ago",
  },
  {
    id: "n3",
    kind: "system",
    unread: true,
    title: "Live class requires approval",
    body: "Ge'ez Language — Advanced Grammar requested by Hiwot Alemu.",
    time: "1h ago",
  },
  {
    id: "n4",
    kind: "teacher",
    title: "Bereket Assefa submitted a revision",
    body: "Baptism Rites — Doctrinal Overview Version 1.3 is ready for re-review.",
    time: "2h ago",
  },
  {
    id: "n5",
    kind: "system",
    title: "Teacher verification request",
    body: "Biruk Mengistu applied for teaching rights in Theology and Church History.",
    time: "3h ago",
  },
];
