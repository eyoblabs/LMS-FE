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
    labelKey: "adminNav.digitalLibrary",
    icon: Library,
    subItems: [
      { id: "books", labelKey: "adminNav.books" },
      { id: "manuscripts", labelKey: "adminNav.manuscripts" },
      { id: "categories", labelKey: "adminNav.categories" },
      { id: "approvals", labelKey: "adminNav.approvals" },
    ],
  },
  {
    id: "reports",
    labelKey: "adminNav.reports",
    icon: BarChart3,
    subItems: [
      { id: "students", labelKey: "adminNav.students" },
      { id: "teachers", labelKey: "adminNav.teachers" },
      { id: "gemgami", labelKey: "adminNav.gemgami" },
      { id: "finance", labelKey: "adminNav.finance" },
      { id: "platform", labelKey: "adminNav.platform" },
      { id: "learning-analytics", labelKey: "adminNav.learningAnalytics" },
    ],
  },
  {
    id: "notifications",
    labelKey: "adminNav.notifications",
    icon: Bell,
    subItems: [
      { id: "email", labelKey: "adminNav.email" },
      { id: "sms", labelKey: "adminNav.sms" },
      { id: "push", labelKey: "adminNav.push" },
    ],
  },
  {
    id: "settings",
    labelKey: "adminNav.systemSettings",
    icon: Settings,
    subItems: [
      { id: "organization", labelKey: "adminNav.organization" },
      { id: "languages", labelKey: "adminNav.languages" },
      { id: "branding", labelKey: "adminNav.branding" },
      { id: "security", labelKey: "adminNav.security" },
      { id: "storage", labelKey: "adminNav.storage" },
      { id: "integrations", labelKey: "adminNav.integrations" },
    ],
  },
  {
    id: "audit-logs",
    labelKey: "adminNav.auditLogs",
    icon: History,
    subItems: [
      { id: "all-activities", labelKey: "adminNav.allUserActivities" },
      { id: "security-logs", labelKey: "adminNav.securityLogs" },
      { id: "login-history", labelKey: "adminNav.loginHistory" },
      { id: "publishing-logs", labelKey: "adminNav.publishingLogs" },
    ],
  },
  {
    id: "workflow",
    labelKey: "adminNav.workflowAutomation",
    icon: GitBranch,
    subItems: [
      { id: "teacher-submission", labelKey: "adminNav.teacherSubmission" },
      {
        id: "gemgami-assignment",
        labelKey: "adminNav.automaticGemgamiAssignment",
      },
      { id: "approval", labelKey: "adminNav.approval" },
      { id: "publication", labelKey: "adminNav.publication" },
      { id: "student-notification", labelKey: "adminNav.studentNotification" },
    ],
  },
];
