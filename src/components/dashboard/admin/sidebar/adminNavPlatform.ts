import {
  LayoutDashboard,
  Users,
  ShieldAlert,
  GraduationCap,
  Compass,
  FileCheck2,
  CreditCard,
} from "lucide-react";
import { AdminSection, AdminNavSubItem } from "@/types/admin";

export interface NavGroupConfig {
  id: AdminSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  subItems?: AdminNavSubItem[];
}

export const OVERVIEW_GROUPS: NavGroupConfig[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
];

export const PLATFORM_GROUPS: NavGroupConfig[] = [
  {
    id: "users",
    label: "User Management",
    icon: Users,
    subItems: [
      { id: "students", label: "Students" },
      { id: "teachers", label: "Teachers" },
      { id: "gemgami", label: "Gemgami" },
      { id: "officers", label: "Admission Officers" },
      { id: "admins", label: "Admins" },
    ],
  },
  {
    id: "roles",
    label: "Role Management",
    icon: ShieldAlert,
    subItems: [
      { id: "permissions", label: "Permissions" },
      { id: "rbac", label: "RBAC" },
      { id: "custom-roles", label: "Custom Roles" },
    ],
  },
  {
    id: "academics",
    label: "Academic Management",
    icon: GraduationCap,
    subItems: [
      { id: "programs", label: "Programs" },
      { id: "curriculum", label: "Curriculum" },
      { id: "categories", label: "Categories" },
      { id: "course-types", label: "Course Types" },
      { id: "calendar", label: "Academic Calendar" },
    ],
  },
  {
    id: "courses",
    label: "Course Oversight",
    icon: Compass,
    subItems: [
      { id: "monitor", label: "Monitor all Courses" },
      { id: "assign-gemgami", label: "Assign Gemgami" },
      { id: "override-approval", label: "Override Approval" },
      { id: "archive", label: "Archive" },
      { id: "restore", label: "Restore" },
      { id: "emergency-unpublish", label: "Emergency Unpublish" },
    ],
  },
  {
    id: "admissions",
    label: "Admissions",
    icon: FileCheck2,
    subItems: [
      { id: "applications", label: "Applications" },
      { id: "entrance-exams", label: "Entrance Exams" },
      { id: "interviews", label: "Interviews" },
      { id: "enrollment", label: "Enrollment" },
    ],
  },
  {
    id: "payments",
    label: "Payments",
    icon: CreditCard,
    subItems: [
      { id: "transactions", label: "Transactions" },
      { id: "payouts", label: "Payouts" },
      { id: "gateways", label: "Payment Gateways" },
      { id: "invoices", label: "Invoices" },
      { id: "refunds", label: "Refunds" },
    ],
  },
];
