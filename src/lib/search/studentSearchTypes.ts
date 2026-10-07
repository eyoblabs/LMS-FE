import { StudentCourse } from "@/types/student";
import { StudentDashboardData } from "@/types/student/dashboard";
import { AssignmentListItemData } from "@/stores/student/useStudentAssignmentsStore";
import { AssessmentCard, StudentLiveClassItem } from "@/types/student";

export type SearchKind =
  | "course"
  | "program"
  | "assignment"
  | "assessment"
  | "live-class"
  | "page";

export interface SearchRecord {
  kind: SearchKind;
  id: string;
  title: string;
  subtitle: string;
  url: string;
  tag?: string;
  keywords: string[];
}

export interface StudentSearchSourceData {
  dashboardData?: StudentDashboardData | null;
  courses?: StudentCourse[];
  assignments?: AssignmentListItemData[];
  assessments?: AssessmentCard[];
  liveClasses?: StudentLiveClassItem[];
}

export const SEARCH_KIND_LABELS: Record<SearchKind, string> = {
  course: "Courses",
  program: "Programs",
  assignment: "Assignments",
  assessment: "Assessments",
  "live-class": "Live Classes",
  page: "Quick Navigation",
};

export const SEARCH_KIND_ORDER: SearchKind[] = [
  "course",
  "program",
  "assignment",
  "assessment",
  "live-class",
  "page",
];

export const MAX_RESULTS_PER_GROUP = 4;

export const STATIC_PAGES: SearchRecord[] = [
  {
    kind: "page",
    id: "nav-dashboard",
    title: "Student Dashboard",
    subtitle: "Overview, metrics & continue learning",
    url: "/dashboard",
    tag: "Portal",
    keywords: ["home", "dashboard", "overview", "main"],
  },
  {
    kind: "page",
    id: "nav-programs",
    title: "My Long-Term Programs",
    subtitle: "Curriculum progression & milestones",
    url: "/dashboard/programs",
    tag: "Academic",
    keywords: ["program", "zema", "qene", "theology", "curriculum"],
  },
  {
    kind: "page",
    id: "nav-courses",
    title: "My Enrolled Courses",
    subtitle: "Active courses, modules & lessons",
    url: "/dashboard/courses",
    tag: "Learning",
    keywords: ["courses", "classes", "lessons", "studies"],
  },
  {
    kind: "page",
    id: "nav-calendar",
    title: "Calendar & Feasts",
    subtitle: "Liturgical events, deadlines & schedule",
    url: "/dashboard/calendar",
    tag: "Schedule",
    keywords: ["calendar", "feasts", "schedule", "events", "dates"],
  },
  {
    kind: "page",
    id: "nav-assignments",
    title: "Assignments Hub",
    subtitle: "Homework, drafts & submissions",
    url: "/dashboard/assignments",
    tag: "Coursework",
    keywords: ["assignments", "homework", "tasks", "submissions"],
  },
  {
    kind: "page",
    id: "nav-assessments",
    title: "Assessments & Quizzes",
    subtitle: "Evaluations, tests & scores",
    url: "/dashboard/assessments",
    tag: "Exams",
    keywords: ["quiz", "test", "exam", "assessment", "evaluation"],
  },
  {
    kind: "page",
    id: "nav-live-classes",
    title: "Live Classes Room",
    subtitle: "Interactive sessions & video cohorts",
    url: "/dashboard/live-classes",
    tag: "Live",
    keywords: ["live", "video", "classroom", "meeting", "livekit"],
  },
  {
    kind: "page",
    id: "nav-discussions",
    title: "Discussions & Community",
    subtitle: "Student forums & teacher messaging",
    url: "/dashboard/discussions",
    tag: "Community",
    keywords: ["forum", "community", "chat", "messages", "discussions"],
  },
  {
    kind: "page",
    id: "nav-library",
    title: "Digital Library",
    subtitle: "Scriptures, chant audio & manuscripts",
    url: "/dashboard/library",
    tag: "Library",
    keywords: ["library", "books", "audio", "chant", "manuscripts"],
  },
  {
    kind: "page",
    id: "nav-certificates",
    title: "Certificates & Credentials",
    subtitle: "Earned diplomas & spiritual recognition",
    url: "/dashboard/certificates",
    tag: "Awards",
    keywords: ["certificates", "diploma", "awards", "credentials"],
  },
];
