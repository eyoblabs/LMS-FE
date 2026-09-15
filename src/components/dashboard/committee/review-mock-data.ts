import type {
  ContentKind,
  PublishListedItem,
  PublishReadyItem,
  QueueItem,
  TeacherMessage,
  WorkflowCard,
} from "./types";

export const CONTENT_FILTERS: Array<"All" | ContentKind> = [
  "All",
  "Course",
  "Lesson",
  "Module",
  "Assignment",
  "Quiz",
  "Manuscript",
];

export const QUEUE_ITEMS: QueueItem[] = [
  {
    id: "q1",
    kind: "Lesson",
    status: "pending",
    time: "11:45",
    title: "Baptism Rites – Doctrinal Overview",
    author: "Bereket Assefa",
    topic: "Sacraments",
  },
  {
    id: "q2",
    kind: "Module",
    status: "pending",
    time: "11:20",
    title: "Zema – Vocal Techniques Module",
    author: "Hiwot Alemu",
    topic: "Ethiopian Music",
  },
  {
    id: "q3",
    kind: "Course",
    status: "pending",
    time: "10:55",
    title: "ቅዱስ ያሬድ — የዜማ ስልት ታሪክ",
    author: "Dawit Tesfaye",
    topic: "Ethiopian Music",
  },
  {
    id: "q4",
    kind: "Lesson",
    status: "under-review",
    time: "10:30",
    title: "Qene Poetry Forms – Lesson 4",
    author: "Solomon Hailu",
    topic: "Qene",
  },
  {
    id: "q5",
    kind: "Manuscript",
    status: "pending",
    time: "10:05",
    title: "ፍቅረ ነቢያት — Manuscript Transcription",
    author: "Mekdes Tadesse",
    topic: "Sacred Texts",
  },
  {
    id: "q6",
    kind: "Module",
    status: "pending",
    time: "09:40",
    title: "Church Fathers of Alexandria — Module 2",
    author: "Yonas Wolde",
    topic: "Patristics",
  },
  {
    id: "q7",
    kind: "Module",
    status: "under-review",
    time: "09:15",
    title: "Liturgical Calendar — Module 3",
    author: "Selamawit Girma",
    topic: "Theology",
    note: "Cross-reference feast days with official church calendar",
    revisionCount: 1,
  },
];

export const WORKFLOW_CARDS: WorkflowCard[] = [
  {
    id: "w1",
    kind: "Course",
    status: "pending",
    title: "ቅዱስ ያሬድ — የዜማ ስልት ታሪክ",
    author: "Dawit Tesfaye",
    initials: "DT",
  },
  {
    id: "w2",
    kind: "Manuscript",
    status: "pending",
    title: "ፍቅረ ነቢያት — Manuscript Transcription",
    author: "Mekdes Tadesse",
    initials: "MT",
  },
  {
    id: "w3",
    kind: "Module",
    status: "pending",
    title: "Zema — Vocal Techniques Module",
    author: "Hiwot Alemu",
    initials: "HA",
  },
  {
    id: "w4",
    kind: "Lesson",
    status: "pending",
    title: "Baptism Rites — Doctrinal Overview",
    author: "Bereket Assefa",
    initials: "BA",
  },
  {
    id: "w5",
    kind: "Module",
    status: "pending",
    title: "Church Fathers of Alexandria — Module 2",
    author: "Yonas Wolde",
    initials: "YW",
  },
  {
    id: "w6",
    kind: "Module",
    status: "under-review",
    title: "Liturgical Calendar — Module 3",
    author: "Selamawit Girma",
    initials: "SG",
  },
  {
    id: "w7",
    kind: "Lesson",
    status: "under-review",
    title: "Qene Poetry Forms — Lesson 4",
    author: "Solomon Hailu",
    initials: "SH",
  },
  {
    id: "w8",
    kind: "Lesson",
    status: "needs-revision",
    title: "Ge'ez Script Writing — Lesson 7",
    author: "Hiwot Alemu",
    initials: "HA",
  },
  {
    id: "w9",
    kind: "Quiz",
    status: "approved",
    title: "Ethiopian Orthodox Christology Quiz",
    author: "Bereket Assefa",
    initials: "BA",
  },
  {
    id: "w10",
    kind: "Manuscript",
    status: "rejected",
    title: "Ethiopian Orthodox Fasting Guide",
    author: "Selamawit Girma",
    initials: "SG",
  },
  {
    id: "w11",
    kind: "Assignment",
    status: "scheduled",
    title: "Debre Libanos History — Assignment",
    author: "Yonas Wolde",
    initials: "YW",
  },
];

export const WORKFLOW_COLUMNS: Array<{
  id: WorkflowCard["status"];
  label: string;
  color: string;
}> = [
  { id: "pending", label: "Pending", color: "#D9A441" },
  { id: "under-review", label: "Under Review", color: "#3B82F6" },
  { id: "needs-revision", label: "Needs Revision", color: "#E07A3D" },
  { id: "approved", label: "Approved", color: "#22A06B" },
  { id: "rejected", label: "Rejected", color: "#E24B4A" },
  { id: "scheduled", label: "Scheduled", color: "#8B5CF6" },
];

export const KIND_COLOR: Record<ContentKind, string> = {
  Course: "text-[#556B3A]",
  Lesson: "text-[#3B82F6]",
  Module: "text-[#8B5CF6]",
  Assignment: "text-[#E07A3D]",
  Quiz: "text-[#C45B8C]",
  Manuscript: "text-[#2A9D8F]",
};

export const REVIEW_DOC = {
  kind: "Module" as ContentKind,
  status: "under-review" as const,
  title: "Liturgical Calendar — Module 3",
  author: "Selamawit Girma",
  topic: "Theology",
  submittedAt: "2026-07-29 14:30",
  reviewer: "Abebe Kebede",
  overview:
    "This module introduces the liturgical calendar of the Ethiopian Orthodox Tewahedo Church, covering major feast days, fasting seasons, and how the calendar shapes parish life throughout the year.",
  sections: [
    {
      heading: "Section 1: Major Feast Days",
      body: "Students will study Timkat, Meskel, and Qiddus Yohannes — including how each feast is celebrated in the parish and what theological themes they emphasize.",
    },
    {
      heading: "Section 2: Fasting Calendar",
      body: "An overview of Tsome Nebiyat, Tsome Filseta, and related fasting seasons, with guidance on how instructors should introduce discipline and pastoral care.",
    },
  ],
  note: "The date listed for Timkat in the table below needs to be cross-referenced with the 2026 official calendar. The Ethiopian calendar year affects the Gregorian date each year.",
};

export const TEACHER_MESSAGES: TeacherMessage[] = [
  {
    id: "m1",
    author: "Selamawit Girma",
    time: "14:00",
    body: "Updated feast day count to 180 based on the 2024 calendar. Please check Section 1.",
  },
  {
    id: "m2",
    author: "Selamawit Girma",
    time: "16:30",
    body: "Added a citation from Fetha Nagast under the fasting calendar section.",
  },
];

export const PUBLISH_READY: PublishReadyItem[] = [
  {
    id: "p1",
    title: "Ethiopian Orthodox Christology Quiz",
    kind: "Quiz",
    author: "Bereket Assefa",
    reviewer: "Abebe Kebede",
  },
];

export const PUBLISH_SCHEDULED: PublishListedItem[] = [
  {
    id: "ps1",
    title: "Debre Libanos History — Assignment",
    meta: "Yonas Wolde · Church History",
    statusLabel: "Scheduled: Aug 1, 09:00",
    statusTone: "scheduled",
  },
];

export const PUBLISH_LIVE: PublishListedItem[] = [
  {
    id: "pl1",
    title: "Anaphora of the Apostles — Deep Study",
    meta: "Almaz Bekele · Reviewed by Abebe Kebede",
    statusLabel: "Published",
    statusTone: "published",
  },
];

export const COMMITTEE_PAGE_TITLES: Record<string, string> = {
  dashboard: "Gemgami Dashboard",
  "review-queue": "Review Queue",
  "approval-workflow": "Approval Workflow",
  "review-interface": "Review Interface",
  publishing: "Publishing Control",
  "live-classes": "Live Class Requests",
  discussions: "Discussion Moderation",
  "teacher-verification": "Teacher Verification",
  analytics: "Review Analytics",
  "audit-trail": "Audit Trail",
  notifications: "Notifications",
};
