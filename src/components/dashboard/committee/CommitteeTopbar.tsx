"use client";

import { Bell, ChevronDown, Menu } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";

interface CommitteeTopbarProps {
  title: string;
  showDate?: boolean;
  showSort?: boolean;
  actions?: React.ReactNode;
  onToggleMobileSidebar?: () => void;
}

export function CommitteeTopbar({
  title,
  showDate = false,
  showSort = false,
  actions,
  onToggleMobileSidebar,
}: CommitteeTopbarProps) {
  const user = useAuthStore((s) => s.user);
  const name = user?.name || "Abebe Kebede";
  const shortName = name
    .split(" ")
    .slice(0, 2)
    .map((part, index) => (index === 0 ? part : `${part[0]}.`))
    .join(" ");
  const initials =
    name
      .split(" ")
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase() || "AK";

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-[#E8E6DC] bg-[#f8f7f0]/95 px-4 backdrop-blur md:px-8">
      <div className="flex min-w-0 items-center gap-3">
        {onToggleMobileSidebar && (
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="rounded-lg p-2 text-[#556B3A] hover:bg-white md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}
        <h1 className="truncate font-bricolage text-lg font-bold tracking-tight text-[#292907] md:text-xl">
          {title}
        </h1>
      </div>

      <div className="flex shrink-0 items-center gap-2 md:gap-4">
        {showDate && (
          <p className="hidden text-[11px] font-semibold uppercase tracking-[0.14em] text-[#77796E] lg:block">
            Thursday · July 30, 2026
          </p>
        )}
        {showSort && (
          <button
            type="button"
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-[#E8E6DC] bg-white px-3 text-[12px] font-semibold text-[#556B3A] sm:inline-flex"
          >
            Sort by Date
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        )}
        {actions}
        <button
          type="button"
          className="relative rounded-full p-2 text-[#D9A441] hover:bg-white"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5 fill-[#D9A441]/20" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#C84B31]" />
        </button>
        <div className="flex items-center gap-2 rounded-full border border-[#E8E6DC] bg-white py-1 pl-1 pr-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#152A21] text-[11px] font-bold text-[#D9A441]">
            {initials}
          </div>
          <span className="hidden text-[13px] font-semibold text-[#292907] sm:inline">{shortName}</span>
        </div>
      </div>
    </header>
  );
}
