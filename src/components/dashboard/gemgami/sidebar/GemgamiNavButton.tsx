"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface GemgamiNavButtonProps {
  href: string;
  iconEl: React.ReactNode;
  lbl: string;
  badge?: number;
  isActive: boolean;
  effectiveCollapsed: boolean;
  onClick?: () => void;
}

export function GemgamiNavButton({
  href,
  iconEl,
  lbl,
  badge,
  isActive,
  effectiveCollapsed,
  onClick,
}: GemgamiNavButtonProps) {
  return (
    <div className="relative group w-full flex items-center justify-center">
      <Link
        href={href}
        onClick={onClick}
        className={cn(
          "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition-all cursor-pointer select-none",
          effectiveCollapsed && "justify-center px-0 w-10 h-10 mx-auto",
          isActive
            ? "bg-[#283C25] dark:bg-[#3A4A31] text-white font-bold shadow-xs"
            : "text-[#38452E] dark:text-[#C9CCBB] font-medium hover:bg-[#FAF9F3] dark:hover:bg-[#242B1F] hover:text-[#292907] dark:hover:text-[#ECE9DD]"
        )}
      >
        <span
          className={cn(
            "shrink-0 relative",
            isActive ? "text-white" : "text-[#5A6B52] dark:text-[#93A085]"
          )}
        >
          {iconEl}
          {effectiveCollapsed && badge !== undefined && badge > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-3.5 h-3.5 px-0.5 leading-3.5 text-center text-[9px] font-bold rounded-full bg-[#D9A441] text-[#292907] shadow-md">
              {badge > 99 ? "99+" : badge}
            </span>
          )}
        </span>

        {!effectiveCollapsed && (
          <>
            <span className="truncate flex-1 text-xs">{lbl}</span>
            {badge !== undefined && badge > 0 && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#D9A441] text-[#292907] ml-auto shrink-0 shadow-2xs">
                {badge}
              </span>
            )}
          </>
        )}
      </Link>

      {/* Floating Hover Tooltip in Collapsed Mode */}
      {effectiveCollapsed && (
        <div className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3.5 z-50 hidden group-hover:flex items-center gap-2 px-3 py-1.5 bg-[#282907] dark:bg-[#1C2016] text-white text-xs font-semibold rounded-lg shadow-2xl border border-[#D9A441]/30 whitespace-nowrap">
          <span>{lbl}</span>
          {badge !== undefined && badge > 0 && (
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#D9A441] text-[#292907]">
              {badge}
            </span>
          )}
          <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-[#282907] dark:border-r-[#1C2016]" />
        </div>
      )}
    </div>
  );
}
