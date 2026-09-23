export interface AdminTourStep {
  id: string;
  selector?: string;
  title: string;
  body: string;
}

export const ADMIN_TOUR_STEPS: AdminTourStep[] = [
  {
    id: "welcome",
    title: "Welcome to Gubaye Super Admin",
    body: "Take a 1-minute guided tour through your core administrative controls, accreditation workflows, and security oversight.",
  },
  {
    id: "sidebar",
    selector: '[data-tour="admin-sidebar"]',
    title: "Hierarchical Platform Navigation",
    body: "Access your platform members (Students, Teachers, Gemgami Reviewers), Academic curriculum, Admissions, and Governance finance & logs.",
  },
  {
    id: "search",
    selector: '[data-tour="global-search"]',
    title: "Real-Time Global Search",
    body: "Fuzzy search across live enrolled students, active courses, audit logs, and system sections with keyboard navigation.",
  },
  {
    id: "notifications",
    selector: '[data-tour="notifications-bell"]',
    title: "Alerts & Announcements",
    body: "Receive live alerts on pending course approvals, system updates, and broadcast platform-wide notifications.",
  },
  {
    id: "theme",
    selector: '[data-tour="theme-toggle"]',
    title: "Theme & Dark Mode",
    body: "Switch effortlessly between daylight and sleek night mode tailored to your preference.",
  },
  {
    id: "profile",
    selector: '[data-tour="admin-profile"]',
    title: "Profile & Language Switching",
    body: "Toggle language instantly between English and Amharic (አማ), manage 2FA security, or sign out safely.",
  },
  {
    id: "ready",
    title: "You're Ready to Govern!",
    body: "You can reopen operational guides or replay this tour anytime from the Super Admin Help Center in your profile menu.",
  },
];

export const ADMIN_TOUR_EVENT = "gubaye:start-admin-tour";
export const STORAGE_KEY_ADMIN_TOUR = "gubaye-admin-tour-completed";
