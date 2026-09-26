import type { TranslationKey } from "@/i18n";

export type AdminSection =
  | "dashboard"
  | "users"
  | "roles"
  | "academics"
  | "courses"
  | "admissions"
  | "payments"
  | "library"
  | "reports"
  | "notifications"
  | "settings"
  | "audit-logs"
  | "workflow";

export type AdminView = AdminSection;

export type AdminSettingsTab =
  | "organization"
  | "languages"
  | "branding"
  | "security"
  | "storage"
  | "integrations"
  | "certificates";

export interface SecuritySettingsData {
  displayName: string;
  defaultLanguage: string;
  adminEmail: string;
  timezone: string;
  platformProtectionEnabled: boolean;
}

export interface AdminNavSubItem {
  id: string;
  labelKey: TranslationKey;
  badge?: number | string;
}

export interface AdminNavAccordionItem {
  id: AdminSection;
  labelKey: TranslationKey;
  icon: string;
  subItems?: AdminNavSubItem[];
}

export interface AdminTableRecord {
  id: string;
  name: string;
  nameAmharic?: string;
  email: string;
  role: string;
  status: "Active" | "Pending" | "Suspended" | "Review";
  lastActivity: string;
  avatarColor?: string;
  profilePicture?: string | null;
}

export * from "./courses";
