import type { TranslationKey } from "@/i18n";

export interface AdminTourStep {
  id: string;
  selector?: string;
  titleKey: TranslationKey;
  bodyKey: TranslationKey;
}

export const ADMIN_TOUR_EVENT = "gubaye:start-admin-tour";
export const STORAGE_KEY_ADMIN_TOUR = "gubaye-admin-tour-completed";

export const ADMIN_TOUR_STEPS: AdminTourStep[] = [
  {
    id: "welcome",
    titleKey: "adminTour.welcomeTitle",
    bodyKey: "adminTour.welcomeBody",
  },
  {
    id: "sidebar",
    selector: '[data-tour="admin-sidebar"]',
    titleKey: "adminTour.sidebarTitle",
    bodyKey: "adminTour.sidebarBody",
  },
  {
    id: "search",
    selector: '[data-tour="global-search"]',
    titleKey: "adminTour.searchTitle",
    bodyKey: "adminTour.searchBody",
  },
  {
    id: "notifications",
    selector: '[data-tour="notifications-bell"]',
    titleKey: "adminTour.notificationsTitle",
    bodyKey: "adminTour.notificationsBody",
  },
  {
    id: "language",
    selector: '[data-tour="language-toggle"]',
    titleKey: "adminTour.languageTitle",
    bodyKey: "adminTour.languageBody",
  },
  {
    id: "theme",
    selector: '[data-tour="theme-toggle"]',
    titleKey: "adminTour.themeTitle",
    bodyKey: "adminTour.themeBody",
  },
  {
    id: "ready",
    titleKey: "adminTour.readyTitle",
    bodyKey: "adminTour.readyBody",
  },
];
