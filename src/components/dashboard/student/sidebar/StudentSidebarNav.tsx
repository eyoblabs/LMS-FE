"use client";

import React from "react";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Layers,
  BookOpen,
  Calendar,
  FileText,
  CheckSquare,
  Video,
  BarChart2,
  MessageSquare,
  Library,
  Award,
  Bell,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { StudentNavButton } from "./StudentNavButton";
import { useAuthStore } from "@/stores/authStore";
import { useI18n } from "@/i18n";
import { TranslationKey } from "@/i18n/types";

interface StudentSidebarNavProps {
  effectiveCollapsed: boolean;
  onItemClick?: () => void;
}

interface NavItem {
  labelKey: TranslationKey;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

interface NavGroup {
  titleKey: TranslationKey;
  items: NavItem[];
}

const GROUPS: NavGroup[] = [
  {
    titleKey: "studentNav.groupOverview",
    items: [{ labelKey: "studentNav.dashboard", href: "/dashboard", icon: LayoutDashboard }],
  },
  {
    titleKey: "studentNav.groupLearning",
    items: [
      { labelKey: "studentNav.myPrograms", href: "/dashboard/programs", icon: Layers },
      { labelKey: "studentNav.myCourses", href: "/dashboard/courses", icon: BookOpen },
      { labelKey: "studentNav.calendar", href: "/dashboard/calendar", icon: Calendar },
      {
        labelKey: "studentNav.assignments",
        href: "/dashboard/assignments",
        icon: FileText,
        badge: 2,
      },
      { labelKey: "studentNav.assessments", href: "/dashboard/assessments", icon: CheckSquare },
      { labelKey: "studentNav.liveClasses", href: "/dashboard/live-classes", icon: Video },
      { labelKey: "studentNav.progress", href: "/dashboard/progress", icon: BarChart2 },
    ],
  },
  {
    titleKey: "studentNav.groupCommunity",
    items: [
      { labelKey: "studentNav.discussions", href: "/dashboard/discussions", icon: MessageSquare },
      { labelKey: "studentNav.digitalLibrary", href: "/dashboard/library", icon: Library },
      { labelKey: "studentNav.certificates", href: "/dashboard/certificates", icon: Award },
    ],
  },
  {
    titleKey: "studentNav.groupAccount",
    items: [
      {
        labelKey: "studentNav.notifications",
        href: "/dashboard/notifications",
        icon: Bell,
        badge: 4,
      },
      { labelKey: "studentNav.profileSettings", href: "/dashboard/settings", icon: Settings },
    ],
  },
];

const COMMITTEE_GROUP: NavGroup = {
  titleKey: "studentNav.groupEvaluation",
  items: [
    { labelKey: "studentNav.theologicalReview", href: "/dashboard/gemgami", icon: ShieldCheck },
  ],
};

export function StudentSidebarNav({
  effectiveCollapsed,
  onItemClick,
}: StudentSidebarNavProps) {
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const { t } = useI18n();
  const isCommittee = ["committee", "gemgami", "admin"].includes(user?.role?.toLowerCase() ?? "");

  const activeGroups = React.useMemo<NavGroup[]>(() => {
    if (!isCommittee) return GROUPS;
    return [COMMITTEE_GROUP, ...GROUPS];
  }, [isCommittee]);

  return (
    <div className="nav-container flex-1 overflow-y-auto overflow-x-hidden scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden px-2.5 py-3 space-y-3">
      {activeGroups.map((group, idx) => (
        <div key={group.titleKey} className="space-y-0.5">
          {!effectiveCollapsed ? (
            <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] dark:text-[#7E8272] px-3 pt-2 pb-0.5 uppercase select-none truncate">
              {t(group.titleKey)}
            </div>
          ) : idx > 0 ? (
            <div className="w-6 h-px bg-[#E8E6DC]/80 dark:bg-[#2A2F22] mx-auto my-1.5" />
          ) : null}

          {group.items.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard" || pathname === "/dashboard/student"
                : pathname?.startsWith(item.href);

            return (
              <StudentNavButton
                key={item.href}
                href={item.href}
                iconEl={<Icon className="w-4 h-4" />}
                lbl={t(item.labelKey)}
                badge={item.badge}
                isActive={isActive}
                effectiveCollapsed={effectiveCollapsed}
                onClick={onItemClick}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
