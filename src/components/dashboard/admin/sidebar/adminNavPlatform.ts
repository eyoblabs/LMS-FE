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
import type { TranslationKey } from "@/i18n";

export interface NavGroupConfig {
  id: AdminSection;
  labelKey: TranslationKey;
  icon: React.ComponentType<{ className?: string }>;
  subItems?: AdminNavSubItem[];
}

export const OVERVIEW_GROUPS: NavGroupConfig[] = [
  { id: "dashboard", labelKey: "adminNav.dashboard", icon: LayoutDashboard },
];

export const PLATFORM_GROUPS: NavGroupConfig[] = [
  {
    id: "users",
    labelKey: "adminNav.userManagement",
    icon: Users,
    subItems: [
      { id: "students", labelKey: "adminNav.students" },
      { id: "teachers", labelKey: "adminNav.teachers" },
      { id: "gemgami", labelKey: "adminNav.gemgami" },
      { id: "admins", labelKey: "adminNav.admins" },
    ],
  },
  {
    id: "roles",
    labelKey: "adminNav.roleManagement",
    icon: ShieldAlert,
    subItems: [
      { id: "permissions", labelKey: "adminNav.permissions" },
      { id: "rbac", labelKey: "adminNav.rbac" },
      { id: "custom-roles", labelKey: "adminNav.customRoles" },
    ],
  },
  {
    id: "academics",
    labelKey: "adminNav.academicManagement",
    icon: GraduationCap,
    subItems: [
      { id: "programs", labelKey: "adminNav.programs" },
      { id: "curriculum", labelKey: "adminNav.curriculum" },
      { id: "categories", labelKey: "adminNav.categories" },
      { id: "course-types", labelKey: "adminNav.courseTypes" },
      { id: "calendar", labelKey: "adminNav.academicCalendar" },
    ],
  },
  {
    id: "courses",
    labelKey: "adminNav.courseOversight",
    icon: Compass,
    subItems: [
      { id: "monitor", labelKey: "adminNav.monitorAllCourses" },
      { id: "assign-gemgami", labelKey: "adminNav.assignGemgami" },
      { id: "override-approval", labelKey: "adminNav.overrideApproval" },
      { id: "archive", labelKey: "adminNav.archive" },
      { id: "restore", labelKey: "adminNav.restore" },
      { id: "emergency-unpublish", labelKey: "adminNav.emergencyUnpublish" },
    ],
  },
  {
    id: "admissions",
    labelKey: "adminNav.admissions",
    icon: FileCheck2,
    subItems: [
      { id: "applications", labelKey: "adminNav.applications" },
      { id: "entrance-exams", labelKey: "adminNav.entranceExams" },
      { id: "interviews", labelKey: "adminNav.interviews" },
      { id: "enrollment", labelKey: "adminNav.enrollment" },
    ],
  },
  {
    id: "payments",
    labelKey: "adminNav.payments",
    icon: CreditCard,
    subItems: [
      { id: "transactions", labelKey: "adminNav.transactions" },
      { id: "payouts", labelKey: "adminNav.payouts" },
      { id: "gateways", labelKey: "adminNav.paymentGateways" },
      { id: "invoices", labelKey: "adminNav.invoices" },
      { id: "refunds", labelKey: "adminNav.refunds" },
    ],
  },
];
