import React from "react";
import { Users, BookOpen, ShieldCheck, Wallet, FileText, Bell } from "lucide-react";

export interface AdminHelpArticle {
  id: string;
  title: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  intro: string;
  steps: string[];
  tips?: string[];
}

export const ADMIN_HELP_ARTICLES: AdminHelpArticle[] = [
  {
    id: "user-management",
    title: "Managing Users & Assigning Staff Roles",
    category: "Users",
    icon: Users,
    intro: "How to manage students, teachers, Gemgami reviewers, and admission officers.",
    steps: [
      "Open the left sidebar and expand the 'Platform Members' accordion.",
      "Select 'Students', 'Teachers', or 'Gemgami Committee' to view all enrolled records.",
      "Click on any user row or use the search bar to filter by name or email.",
      "To change privileges, open 'Roles & RBAC' and update the user's role assignment.",
    ],
    tips: ["Admins cannot demote their own account without confirmation from another Super Admin."],
  },
  {
    id: "course-oversight",
    title: "Course Publishing & Quality Review",
    category: "Academics",
    icon: BookOpen,
    intro: "Reviewing submitted theological course materials before public release.",
    steps: [
      "Navigate to 'Course Oversight' or 'Workflow Automation'.",
      "Inspect courses marked as 'Under Review' by Gemgami theological examiners.",
      "Check lesson videos, syllabus objectives, and quiz accuracy.",
      "Click 'Approve & Publish' to make the course live on the student portal.",
    ],
    tips: ["A minimum of 2 Gemgami reviewer approvals is recommended for theological coursework."],
  },
  {
    id: "security-policies",
    title: "System Security & Session Configuration",
    category: "Security",
    icon: ShieldCheck,
    intro: "Configuring 2FA enforcement, IP whitelist restrictions, and brute force thresholds.",
    steps: [
      "Click your avatar in the top right and select 'System Settings'.",
      "Switch to the 'Security' tab.",
      "Enable 'Two-Factor Authentication (2FA)' for administrative roles.",
      "Set your session timeout duration and maximum failed login attempts.",
      "Click 'Save Security Settings' to apply the updated policy platform-wide.",
    ],
    tips: ["Session timeouts will gracefully log out inactive users and preserve unsaved draft work."],
  },
  {
    id: "financial-ledger",
    title: "Tuition Payments & Payout Processing",
    category: "Finance",
    icon: Wallet,
    intro: "Auditing transactions and reconciling Telebirr, Chapa, and CBE Birr payouts.",
    steps: [
      "Go to 'Governance & Finance' > 'Payments & Ledger'.",
      "Filter by payment gateway provider or status (Completed, Pending, Failed).",
      "Export CSV reports for external institutional bookkeeping.",
    ],
    tips: ["Payout disbursements to certified teachers are reconciled on the 1st of every month."],
  },
  {
    id: "audit-logs",
    title: "Inspecting the Immutable Audit Trail",
    category: "Governance",
    icon: FileText,
    intro: "Every administrative modification is recorded for regulatory and compliance audit.",
    steps: [
      "Select 'Audit Logs' > 'All Activities' from the sidebar.",
      "Search by administrator email, action verb, or affected user ID.",
      "View detailed timestamps, IP origin, and previous vs. updated values.",
    ],
  },
  {
    id: "announcements",
    title: "Broadcasting Urgent Announcements",
    category: "Comms",
    icon: Bell,
    intro: "Send cross-platform push notifications or email blasts to the Gubaye community.",
    steps: [
      "Click the 'New announcement' button on the dashboard overview or go to 'Notifications'.",
      "Compose your headline, body, and audience filter (All, Students, or Teachers).",
      "Click 'Broadcast Now' to deliver instantly.",
    ],
  },
];
