import { type IFuseOptions } from "fuse.js";

export type GemgamiSearchKind = "queue" | "manuscript" | "navigation" | "moderation";

export interface GemgamiSearchRecord {
  id: string;
  kind: GemgamiSearchKind;
  title: string;
  subtitle: string;
  href: string;
  tag: string;
  keywords: string[];
}

export const GEMGAMI_DEFAULT_SEARCH_RECORDS: GemgamiSearchRecord[] = [
  // Primary Review Queue Items
  {
    id: "sub-101",
    kind: "queue",
    title: "St. Yared Hymnology (ድጓ) Curriculum",
    subtitle: "Course Submission · Liqe Tebebt Haddis",
    href: "/dashboard/gemgami/queue",
    tag: "Pending Review",
    keywords: ["yared", "hymnology", "deggua", "course", "liturgy"],
  },
  {
    id: "sub-102",
    kind: "manuscript",
    title: "Ge'ez Liturgical Text Commentary (ትርጓሜ)",
    subtitle: "Manuscript · Abba Tekle Maryam",
    href: "/dashboard/gemgami/review",
    tag: "In Review",
    keywords: ["geez", "liturgical", "commentary", "tirgwame", "manuscript"],
  },
  {
    id: "sub-103",
    kind: "queue",
    title: "Orthodox Dogmatics & Patristics (ነገረ ሃይማኖት)",
    subtitle: "Course Outline · Deacon Solomon",
    href: "/dashboard/gemgami/workflow",
    tag: "Stage 2",
    keywords: ["dogmatics", "patristics", "faith", "haymanot", "orthodox"],
  },
  {
    id: "sub-104",
    kind: "manuscript",
    title: "Synaxarium (ስንክሳር) Annotated Edition",
    subtitle: "Manuscript Translation · Megabi Haddis Eshetu",
    href: "/dashboard/gemgami/publishing",
    tag: "Ready to Publish",
    keywords: ["synaxarium", "senkessar", "saints", "manuscript", "publishing"],
  },
  // Portal Navigation
  {
    id: "nav-dash",
    kind: "navigation",
    title: "Overview Dashboard",
    subtitle: "Review portal analytics and daily queue summary",
    href: "/dashboard/gemgami",
    tag: "Overview",
    keywords: ["dashboard", "home", "stats", "overview"],
  },
  {
    id: "nav-queue",
    kind: "navigation",
    title: "Review Queue",
    subtitle: "All theological submissions awaiting assessment",
    href: "/dashboard/gemgami/queue",
    tag: "Review",
    keywords: ["queue", "submissions", "pending", "theology"],
  },
  {
    id: "nav-workflow",
    kind: "navigation",
    title: "Approval Workflow",
    subtitle: "Multi-stage committee endorsement and tracking",
    href: "/dashboard/gemgami/workflow",
    tag: "Workflow",
    keywords: ["workflow", "approval", "stages", "endorsement"],
  },
  {
    id: "nav-review",
    kind: "navigation",
    title: "Review Interface",
    subtitle: "Deep-dive rubric evaluation and annotation tools",
    href: "/dashboard/gemgami/review",
    tag: "Rubric",
    keywords: ["interface", "rubric", "annotation", "evaluate"],
  },
  {
    id: "nav-publishing",
    kind: "navigation",
    title: "Publishing Registry",
    subtitle: "Authorized ecclesiastical materials and clearance",
    href: "/dashboard/gemgami/publishing",
    tag: "Publishing",
    keywords: ["publishing", "release", "library", "clearance"],
  },
  {
    id: "nav-live",
    kind: "moderation",
    title: "Live Classes Moderation",
    subtitle: "Real-time stream oversight and theological QA",
    href: "/dashboard/gemgami/live-classes",
    tag: "Live",
    keywords: ["live", "classes", "stream", "moderation"],
  },
  {
    id: "nav-discussions",
    kind: "moderation",
    title: "Discussions & Q&A Moderation",
    subtitle: "Student community forums and doctrinal inquiries",
    href: "/dashboard/gemgami/discussions",
    tag: "Forums",
    keywords: ["discussions", "forum", "qa", "comments"],
  },
  {
    id: "nav-analytics",
    kind: "navigation",
    title: "Theological Insights & Analytics",
    subtitle: "Review turnaround metrics and approval velocity",
    href: "/dashboard/gemgami/analytics",
    tag: "Insights",
    keywords: ["analytics", "metrics", "reports", "insights"],
  },
  {
    id: "nav-audit",
    kind: "navigation",
    title: "Audit Trail",
    subtitle: "Immutable log of all review actions and decisions",
    href: "/dashboard/gemgami/audit",
    tag: "Audit",
    keywords: ["audit", "trail", "logs", "security"],
  },
  {
    id: "nav-settings",
    kind: "navigation",
    title: "Reviewer Settings",
    subtitle: "Account preferences, notification alerts, and credentials",
    href: "/dashboard/gemgami/settings",
    tag: "Settings",
    keywords: ["settings", "profile", "password", "preferences"],
  },
];

export const GEMGAMI_FUSE_OPTIONS: IFuseOptions<GemgamiSearchRecord> = {
  isCaseSensitive: false,
  includeScore: true,
  threshold: 0.4,
  minMatchCharLength: 2,
  shouldSort: true,
  keys: [
    { name: "title", weight: 0.6 },
    { name: "keywords", weight: 0.3 },
    { name: "subtitle", weight: 0.2 },
    { name: "tag", weight: 0.1 },
  ],
};
