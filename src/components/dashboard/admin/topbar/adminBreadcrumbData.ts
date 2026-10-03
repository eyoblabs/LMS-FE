import type { TranslationKey } from "@/i18n";

export const SECTION_TITLE_KEYS: Record<string, TranslationKey> = {
  dashboard: "adminBreadcrumbs.sectionDashboard",
  users: "adminBreadcrumbs.sectionUsers",
  academics: "adminBreadcrumbs.sectionAcademics",
  courses: "adminBreadcrumbs.sectionCourses",
  payments: "adminBreadcrumbs.sectionPayments",
  library: "adminBreadcrumbs.sectionLibrary",
  reports: "adminBreadcrumbs.sectionReports",
  notifications: "adminBreadcrumbs.sectionNotifications",
  settings: "adminBreadcrumbs.sectionSettings",
  "audit-logs": "adminBreadcrumbs.sectionAuditLogs",
  profile: "adminBreadcrumbs.sectionProfile",
};

export const SUBITEM_TITLE_KEYS: Record<string, TranslationKey> = {
  students: "adminNav.students",
  teachers: "adminNav.teachers",
  gemgami: "adminNav.gemgami",
  admins: "adminNav.admins",
  programs: "adminNav.programs",
  curriculum: "adminNav.curriculum",
  categories: "adminNav.categories",
  "course-types": "adminNav.courseTypes",
  calendar: "adminNav.academicCalendar",
  monitor: "adminNav.monitorAllCourses",
  "assign-gemgami": "adminNav.assignGemgami",
  "override-approval": "adminNav.overrideApproval",
  archive: "adminNav.archive",
  restore: "adminNav.restore",
  "emergency-unpublish": "adminNav.emergencyUnpublish",
  transactions: "adminNav.transactions",
  payouts: "adminNav.payouts",
  gateways: "adminNav.paymentGateways",
  invoices: "adminNav.invoices",
  refunds: "adminNav.refunds",
  books: "adminNav.books",
  manuscripts: "adminNav.manuscripts",
  approvals: "adminNav.approvals",
  finance: "adminNav.finance",
  platform: "adminNav.platform",
  "learning-analytics": "adminNav.learningAnalytics",
  email: "adminNav.email",
  sms: "adminNav.sms",
  push: "adminNav.push",
  organization: "adminNav.organization",
  languages: "adminNav.languages",
  branding: "adminNav.branding",
  security: "adminNav.security",
  storage: "adminNav.storage",
  integrations: "adminNav.integrations",
  "all-activities": "adminNav.allUserActivities",
  "security-logs": "adminNav.securityLogs",
  "login-history": "adminNav.loginHistory",
  "publishing-logs": "adminNav.publishingLogs",
};

export function getAdminBreadcrumb(section: string, subItem?: string) {
  return {
    sectionKey: SECTION_TITLE_KEYS[section],
    subItemKey: subItem ? SUBITEM_TITLE_KEYS[subItem] : undefined,
  };
}
