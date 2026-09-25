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

interface StudentSidebarNavProps {
  effectiveCollapsed: boolean;
  onItemClick?: () => void;
}

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const GROUPS: NavGroup[] = [
  {
    title: "Overview",
    items: [{ label: "Dashboard", href: "/dashboard", icon: LayoutDashboard }],
  },
  {
    title: "My Learning",
    items: [
      { label: "My Programs", href: "/dashboard/programs", icon: Layers },
      { label: "My Courses", href: "/dashboard/courses", icon: BookOpen },
      { label: "Calendar", href: "/dashboard/calendar", icon: Calendar },
      { label: "Assignments", href: "/dashboard/assignments", icon: FileText, badge: 2 },
      { label: "Assessments", href: "/dashboard/assessments", icon: CheckSquare },
      { label: "Live Classes", href: "/dashboard/live-classes", icon: Video },
      { label: "Progress", href: "/dashboard/progress", icon: BarChart2 },
    ],
  },
  {
    title: "Community",
    items: [
      { label: "Discussions", href: "/dashboard/discussions", icon: MessageSquare },
      { label: "Digital Library", href: "/dashboard/library", icon: Library },
      { label: "Certificates", href: "/dashboard/certificates", icon: Award },
    ],
  },
  {
    title: "Account",
    items: [
      { label: "Notifications", href: "/dashboard/notifications", icon: Bell, badge: 4 },
      { label: "Profile & Settings", href: "/dashboard/settings", icon: Settings },
    ],
  },
];

export function StudentSidebarNav({
  effectiveCollapsed,
  onItemClick,
}: StudentSidebarNavProps) {
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const isCommittee = ["committee", "gemgami", "admin"].includes(user?.role?.toLowerCase() ?? "");

  const activeGroups = React.useMemo<NavGroup[]>(() => {
    if (!isCommittee) return GROUPS;
    return [
      {
        title: "Evaluation",
        items: [{ label: "Theological Review", href: "/dashboard/gemgami", icon: ShieldCheck }],
      },
      ...GROUPS,
    ];
  }, [isCommittee]);

  return (
    <div className="nav-container flex-1 overflow-y-auto overflow-x-hidden scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden px-2.5 py-3 space-y-3">
      {activeGroups.map((group, idx) => (
        <div key={group.title} className="space-y-0.5">
          {!effectiveCollapsed ? (
            <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] dark:text-[#7E8272] px-3 pt-2 pb-0.5 uppercase select-none truncate">
              {group.title}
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
                key={item.label}
                href={item.href}
                iconEl={<Icon className="w-4 h-4" />}
                lbl={item.label}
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
