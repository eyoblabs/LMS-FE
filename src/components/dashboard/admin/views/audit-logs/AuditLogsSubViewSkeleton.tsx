"use client";

import React from "react";

export function AuditLogsSubViewSkeleton() {
  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      <div className="h-11 w-full bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] p-2 flex items-center justify-between">
        <div className="h-6 w-64 rounded-lg bg-[#EAE8DD]/60 dark:bg-[#2A3122]/60 animate-pulse" />
        <div className="h-6 w-32 rounded-lg bg-[#EAE8DD]/60 dark:bg-[#2A3122]/60 animate-pulse" />
      </div>

      <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] p-4 space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="flex items-center justify-between p-3 rounded-lg border border-[#E8E6DC]/50 dark:border-[#2A2F22]/50 bg-[#F8F7F0]/40 dark:bg-[#151C12]/40"
          >
            <div className="space-y-2 flex-1">
              <div className="h-4 w-48 rounded bg-[#EAE8DD]/80 dark:bg-[#2A3122]/80 animate-pulse" />
              <div className="h-3 w-72 rounded bg-[#EAE8DD]/50 dark:bg-[#2A3122]/50 animate-pulse" />
            </div>
            <div className="h-6 w-20 rounded-full bg-[#EAE8DD]/70 dark:bg-[#2A3122]/70 animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
