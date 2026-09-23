import {
  Library,
  BarChart3,
  Bell,
  Settings,
  History,
  GitBranch,
} from "lucide-react";
import { NavGroupConfig } from "./adminNavPlatform";

export const GOVERNANCE_GROUPS: NavGroupConfig[] = [
  {
    id: "library",
    label: "Digital Library",
    icon: Library,
    subItems: [
      { id: "books", label: "Books" },
      { id: "manuscripts", label: "Manuscripts" },
      { id: "categories", label: "Categories" },
      { id: "approvals", label: "Approvals" },
    ],
  },
  {
    id: "reports",
    label: "Reports",
    icon: BarChart3,
    subItems: [
      { id: "students", label: "Students" },
      { id: "teachers", label: "Teachers" },
      { id: "gemgami", label: "Gemgami" },
      { id: "finance", label: "Finance" },
      { id: "platform", label: "Platform" },
      { id: "learning-analytics", label: "Learning Analytics" },
    ],
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: Bell,
    subItems: [
      { id: "email", label: "Email" },
      { id: "sms", label: "SMS" },
      { id: "push", label: "Push Notifications" },
    ],
  },
  {
    id: "settings",
    label: "System Settings",
    icon: Settings,
    subItems: [
      { id: "organization", label: "Organization" },
      { id: "languages", label: "Languages" },
      { id: "branding", label: "Branding" },
      { id: "security", label: "Security" },
      { id: "storage", label: "Storage" },
      { id: "integrations", label: "Integrations" },
    ],
  },
  {
    id: "audit-logs",
    label: "Audit Logs",
    icon: History,
    subItems: [
      { id: "all-activities", label: "All User Activities" },
      { id: "security-logs", label: "Security Logs" },
      { id: "login-history", label: "Login History" },
      { id: "publishing-logs", label: "Publishing Logs" },
    ],
  },
  {
    id: "workflow",
    label: "Workflow Automation",
    icon: GitBranch,
    subItems: [
      { id: "teacher-submission", label: "Teacher Submission" },
      { id: "gemgami-assignment", label: "Automatic Gemgami Assignment" },
      { id: "approval", label: "Approval" },
      { id: "publication", label: "Publication" },
      { id: "student-notification", label: "Student Notification" },
    ],
  },
];
