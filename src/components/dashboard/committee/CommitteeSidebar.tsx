"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Inbox,
  GitBranch,
  ScanSearch,
  Send,
  Video,
  MessagesSquare,
  BadgeCheck,
  BarChart3,
  ScrollText,
  Bell,
  type LucideIcon,
} from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { cn } from "@/lib/utils";
import { COMMITTEE_NAV } from "./mock-data";
import type { CommitteeView } from "./types";

const ICONS: Record<CommitteeView, LucideIcon> = {
  dashboard: LayoutDashboard,
  "review-queue": Inbox,
  "approval-workflow": GitBranch,
  "review-interface": ScanSearch,
  publishing: Send,
  "live-classes": Video,
  discussions: MessagesSquare,
  "teacher-verification": BadgeCheck,
  analytics: BarChart3,
  "audit-trail": ScrollText,
  notifications: Bell,
};

interface CommitteeSidebarProps {
  currentView: CommitteeView;
  isMobile?: boolean;
  onNavigate?: () => void;
}

export function CommitteeSidebar({ currentView, isMobile = false, onNavigate }: CommitteeSidebarProps) {
  const user = useAuthStore((s) => s.user);
  const name = user?.name || "Abebe Kebede";
  const initials =
    name
      .split(" ")
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase() || "AK";

  return (
    <aside
      className={cn(
        "flex h-full flex-col bg-[#152A21] text-[#E8E6DC]",
        isMobile ? "w-full" : "fixed inset-y-0 left-0 z-30 w-[248px]",
      )}
    >
      <div className="flex items-center gap-3 px-5 h-16 shrink-0">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D9A441] text-[#152A21] text-sm font-bold shadow-sm">
          7
        </div>
        <div className="min-w-0">
          <p className="font-bricolage text-[15px] font-bold leading-tight text-white truncate">Gemgami</p>
          <p className="text-[11px] text-[#A8AB9D] truncate">Review Committee</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4 space-y-4 scrollbar-none">
        {COMMITTEE_NAV.map((group) => (
          <div key={group.id} className="space-y-1">
            <p className="px-3 pt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#7E8272]">
              {group.label}
            </p>
            {group.items.map((item) => {
              const Icon = ICONS[item.view];
              const active = currentView === item.view;
              return (
                <Link
                  key={item.view}
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] transition-colors",
                    active
                      ? "bg-[#D9A441] text-[#152A21] font-bold"
                      : "text-[#C9CCBB] font-medium hover:bg-white/5 hover:text-white",
                  )}
                >
                  <Icon className={cn("h-4 w-4 shrink-0", active ? "text-[#152A21]" : "text-[#93A085]")} />
                  <span className="truncate flex-1">{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={cn(
                        "ml-auto rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                        active ? "bg-[#152A21]/15 text-[#152A21]" : "bg-[#D9A441] text-[#152A21]",
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="mt-auto border-t border-white/10 px-4 py-4 flex items-center gap-3">
        <div className="relative">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D9A441] text-[#152A21] text-xs font-bold">
            {initials}
          </div>
          <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#152A21] bg-[#22A06B]" />
        </div>
        <div className="min-w-0">
          <p className="text-[13px] font-bold text-white truncate">{name}</p>
          <p className="text-[11px] text-[#A8AB9D] truncate">Chief Reviewer</p>
        </div>
      </div>
    </aside>
  );
}
