"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface QuickActionItem {
  id: string;
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
  onClick: () => void;
  accent?: "green" | "gold";
}

interface PortalQuickActionsProps {
  title: string;
  subtitle?: string;
  actions: QuickActionItem[];
  columnsClassName?: string;
}

/**
 * Action-first grid of large, scannable task buttons shown on Simple Mode
 * Home screens for Admins and Teachers.
 */
export function PortalQuickActions({
  title,
  subtitle,
  actions,
  columnsClassName = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
}: PortalQuickActionsProps) {
  return (
    <section className="rounded-2xl border border-[#EBE8DC] dark:border-[#283522] bg-white dark:bg-[#182015] p-4 sm:p-5 space-y-3.5 shadow-xs">
      <div>
        <h3 className="text-sm sm:text-base font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
          {title}
        </h3>
        {subtitle && (
          <p className="text-xs text-[#7A8272] dark:text-[#A4AC9B] font-manrope mt-0.5">
            {subtitle}
          </p>
        )}
      </div>

      <div className={cn("grid gap-3", columnsClassName)}>
        {actions.map((action) => {
          const Icon = action.icon;
          const isGold = action.accent === "gold";
          return (
            <button
              key={action.id}
              type="button"
              onClick={action.onClick}
              className="group text-left rounded-xl border border-[#E8E6DC] dark:border-[#2C3625] bg-[#FAF9F3] dark:bg-[#1D261A] hover:bg-[#EFF2E5] dark:hover:bg-[#263222] hover:border-[#C5D1B4] dark:hover:border-[#415338] p-3.5 transition-all cursor-pointer flex items-start gap-3"
            >
              <div
                className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105",
                  isGold
                    ? "bg-[#F5EEDB] text-[#9E731C] dark:bg-[#332B18] dark:text-[#E2B755]"
                    : "bg-[#E3EBE1] text-[#2D4428] dark:bg-[#273822] dark:text-[#A3C982]"
                )}
              >
                <Icon className="w-5 h-5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs sm:text-sm font-bold text-[#1E281C] dark:text-[#ECE9DD] truncate">
                    {action.label}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#7A8272] dark:text-[#A4AC9B] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </div>
                <p className="text-[11px] text-[#737669] dark:text-[#A8AB9D] mt-0.5 leading-snug line-clamp-2">
                  {action.hint}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
