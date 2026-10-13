"use client";

import React from "react";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  GitBranch,
  FileCheck,
  UserCheck,
  Video,
  MessageSquare,
  BarChart3,
  ShieldCheck,
  Bell,
  Settings,
} from "lucide-react";
import { GemgamiNavButton } from "./GemgamiNavButton";
import { useGemgamiUIStore } from "@/stores/gemgami/useGemgamiUIStore";
import { useI18n } from "@/i18n";
import { TranslationKey } from "@/i18n/types";

interface GemgamiSidebarNavProps {
  effectiveCollapsed: boolean;
  onItemClick?: () => void;
}

interface NavItem {
  labelKey: TranslationKey;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeKey?: "reviewQueue" | "liveClasses" | "discussions" | "teacherVerification" | "notifications";
}

interface NavGroup {
  titleKey: TranslationKey;
  items: NavItem[];
}

const GROUPS: NavGroup[] = [
  {
    titleKey: "gemgamiNav.groupOverview",
    items: [{ labelKey: "gemgamiNav.dashboard", href: "/dashboard/gemgami", icon: LayoutDashboard }],
  },
  {
    titleKey: "gemgamiNav.groupReview",
    items: [
      { labelKey: "gemgamiNav.reviewQueue", href: "/dashboard/gemgami/queue", icon: Inbox, badgeKey: "reviewQueue" },
      { labelKey: "gemgamiNav.approvalWorkflow", href: "/dashboard/gemgami/workflow", icon: GitBranch },
      { labelKey: "gemgamiNav.reviewInterface", href: "/dashboard/gemgami/review", icon: FileCheck },
      { labelKey: "gemgamiNav.teacherVerification", href: "/dashboard/gemgami/teachers", icon: UserCheck, badgeKey: "teacherVerification" },
    ],
  },
  {
    titleKey: "gemgamiNav.groupModeration",
    items: [
      { labelKey: "gemgamiNav.liveClasses", href: "/dashboard/gemgami/live-classes", icon: Video, badgeKey: "liveClasses" },
      { labelKey: "gemgamiNav.discussions", href: "/dashboard/gemgami/discussions", icon: MessageSquare, badgeKey: "discussions" },
    ],
  },
  {
    titleKey: "gemgamiNav.groupInsights",
    items: [
      { labelKey: "gemgamiNav.analytics", href: "/dashboard/gemgami/analytics", icon: BarChart3 },
      { labelKey: "gemgamiNav.auditTrail", href: "/dashboard/gemgami/audit", icon: ShieldCheck },
    ],
  },
  {
    titleKey: "gemgamiNav.groupAccount",
    items: [
      { labelKey: "gemgamiNav.notifications", href: "/dashboard/gemgami/notifications", icon: Bell, badgeKey: "notifications" },
      { labelKey: "gemgamiNav.settings", href: "/dashboard/gemgami/settings", icon: Settings },
    ],
  },
];

export function GemgamiSidebarNav({ effectiveCollapsed, onItemClick }: GemgamiSidebarNavProps) {
  const pathname = usePathname();
  const { t } = useI18n();
  const badges = useGemgamiUIStore((s) => s.badges);

  return (
    <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-thin">
      {GROUPS.map((group) => (
        <div key={group.titleKey} className="space-y-1">
          {!effectiveCollapsed && (
            <div className="px-3 mb-2 text-[10px] font-bold tracking-wider text-[#77796E] dark:text-[#A8AB9D] uppercase">
              {t(group.titleKey)}
            </div>
          )}
          {group.items.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard/gemgami" && !!pathname?.startsWith(item.href));
            const badgeCount = item.badgeKey ? badges[item.badgeKey] : undefined;

            return (
              <GemgamiNavButton
                key={item.href}
                href={item.href}
                iconEl={<Icon className="w-4 h-4" />}
                lbl={t(item.labelKey)}
                badge={badgeCount}
                isActive={isActive}
                effectiveCollapsed={effectiveCollapsed}
                onClick={onItemClick}
              />
            );
          })}
        </div>
      ))}
    </nav>
  );
}
