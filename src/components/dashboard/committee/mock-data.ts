import type {
  AuditEntry,
  CommitteeStat,
  CommitteeSubmission,
  CommitteeView,
  LiveClassRequest,
  NavGroup,
  WorkflowStage,
} from "./types";

export const COMMITTEE_HOME = "/dashboard/committee";

export const COMMITTEE_VIEW_PATHS: Record<CommitteeView, string> = {
  dashboard: COMMITTEE_HOME,
  "review-queue": `${COMMITTEE_HOME}/review-queue`,
  "approval-workflow": `${COMMITTEE_HOME}/approval-workflow`,
  "review-interface": `${COMMITTEE_HOME}/review-interface`,
  publishing: `${COMMITTEE_HOME}/publishing`,
  "live-classes": `${COMMITTEE_HOME}/live-classes`,
  discussions: `${COMMITTEE_HOME}/discussions`,
  "teacher-verification": `${COMMITTEE_HOME}/teacher-verification`,
  analytics: `${COMMITTEE_HOME}/analytics`,
  "audit-trail": `${COMMITTEE_HOME}/audit-trail`,
  notifications: `${COMMITTEE_HOME}/notifications`,
};

export const COMMITTEE_NAV: NavGroup[] = [
  {
    id: "overview",
    label: "Overview",
    items: [{ view: "dashboard", label: "Dashboard", href: COMMITTEE_VIEW_PATHS.dashboard }],
  },
  {
    id: "review",
    label: "Review",
    items: [
      { view: "review-queue", label: "Review Queue", href: COMMITTEE_VIEW_PATHS["review-queue"], badge: 7 },
      { view: "approval-workflow", label: "Approval Workflow", href: COMMITTEE_VIEW_PATHS["approval-workflow"] },
      { view: "review-interface", label: "Review Interface", href: COMMITTEE_VIEW_PATHS["review-interface"] },
      { view: "publishing", label: "Publishing", href: COMMITTEE_VIEW_PATHS.publishing },
    ],
  },
  {
    id: "moderation",
    label: "Moderation",
    items: [
      { view: "live-classes", label: "Live Classes", href: COMMITTEE_VIEW_PATHS["live-classes"], badge: 3 },
      { view: "discussions", label: "Discussions", href: COMMITTEE_VIEW_PATHS.discussions, badge: 2 },
      {
        view: "teacher-verification",
        label: "Teacher Verification",
        href: COMMITTEE_VIEW_PATHS["teacher-verification"],
        badge: 2,
      },
    ],
  },
  {
    id: "insights",
    label: "Insights",
    items: [
      { view: "analytics", label: "Analytics", href: COMMITTEE_VIEW_PATHS.analytics },
      { view: "audit-trail", label: "Audit Trail", href: COMMITTEE_VIEW_PATHS["audit-trail"] },
    ],
  },
  {
    id: "account",
    label: "Account",
    items: [
      { view: "notifications", label: "Notifications", href: COMMITTEE_VIEW_PATHS.notifications, badge: 5 },
    ],
  },
];

export const COMMITTEE_STATS: CommitteeStat[] = [
  { id: "pending", label: "Pending Reviews", value: 5, hint: "4 submitted today.", accent: "#F4E8C8" },
  { id: "under-review", label: "Under Review", value: 2, hint: "Currently being reviewed.", accent: "#DCE8F5" },
  { id: "live", label: "Live Class Requests", value: 3, hint: "Awaiting approval.", accent: "#E8F0DC" },
  { id: "teachers", label: "Teacher Requests", value: 2, hint: "Pending verification.", accent: "#F5E4DC" },
];

export const COMMITTEE_SUBMISSIONS: CommitteeSubmission[] = [
  {
    id: "1",
    title: "የኢትዮጵያ ሙዚቃ ታሪክ",
    author: "Dawit Tesfaye",
    topic: "Ethiopian Music",
    kind: "Course",
    status: "pending",
  },
  {
    id: "2",
    title: "Introduction to Sacred Texts",
    author: "Hiwot Alemu",
    topic: "Theology",
    kind: "Manuscript",
    status: "under-review",
  },
  {
    id: "3",
    title: "ቅኔ ግጥም ትንታኔ",
    author: "Yonas Bekele",
    topic: "Qene Poetry",
    kind: "Lesson",
    status: "pending",
  },
  {
    id: "4",
    title: "Zema Vocal Techniques",
    author: "Sara Mekonnen",
    topic: "Church Music",
    kind: "Module",
    status: "pending",
  },
  {
    id: "5",
    title: "Baptism Rites Overview",
    author: "Abel Girma",
    topic: "Sacraments",
    kind: "Lesson",
    status: "under-review",
  },
];

export const COMMITTEE_LIVE_CLASSES: LiveClassRequest[] = [
  {
    id: "1",
    title: "Ge'ez Language — Advanced Grammar",
    instructor: "Hiwot Alemu",
    dateLabel: "7/31/2026",
  },
  {
    id: "2",
    title: "Ethiopian Iconography Techniques",
    instructor: "Dawit Tesfaye",
    dateLabel: "8/2/2026",
  },
  {
    id: "3",
    title: "Church Music — Zema Fundamentals",
    instructor: "Sara Mekonnen",
    dateLabel: "8/5/2026",
  },
];

export const COMMITTEE_WORKFLOW: WorkflowStage[] = [
  { id: "pending", label: "Pending", count: 5, color: "#D9A441" },
  { id: "under-review", label: "Under Review", count: 2, color: "#3B82F6" },
  { id: "needs-revision", label: "Needs Revision", count: 1, color: "#E07A3D" },
  { id: "approved", label: "Approved", count: 1, color: "#22A06B" },
  { id: "rejected", label: "Rejected", count: 1, color: "#E24B4A", selected: true },
  { id: "scheduled", label: "Scheduled", count: 1, color: "#8B5CF6" },
  { id: "published", label: "Published", count: 1, color: "#2A9D8F" },
];

export const COMMITTEE_AUDIT: AuditEntry[] = [
  {
    id: "1",
    action: "Published course: Introduction to Ge'ez Grammar",
    actor: "Abebe Kebede",
    time: "11:30",
    tone: "success",
  },
  {
    id: "2",
    action: "Requested revision: Ethiopian Music History",
    actor: "Abebe Kebede",
    time: "10:15",
    tone: "warning",
  },
  {
    id: "3",
    action: "Verified teacher: Hiwot Alemu",
    actor: "Abebe Kebede",
    time: "09:45",
    tone: "success",
  },
  {
    id: "4",
    action: "Rejected submission: Incomplete Manuscript Draft",
    actor: "Abebe Kebede",
    time: "09:12",
    tone: "danger",
  },
];

export function viewFromPathname(pathname: string): CommitteeView {
  if (pathname.includes("/review-queue")) return "review-queue";
  if (pathname.includes("/approval-workflow")) return "approval-workflow";
  if (pathname.includes("/review-interface")) return "review-interface";
  if (pathname.includes("/publishing")) return "publishing";
  if (pathname.includes("/live-classes")) return "live-classes";
  if (pathname.includes("/discussions")) return "discussions";
  if (pathname.includes("/teacher-verification")) return "teacher-verification";
  if (pathname.includes("/analytics")) return "analytics";
  if (pathname.includes("/audit-trail")) return "audit-trail";
  if (pathname.includes("/notifications")) return "notifications";
  return "dashboard";
}
