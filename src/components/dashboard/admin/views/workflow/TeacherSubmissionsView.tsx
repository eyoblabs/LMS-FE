"use client";

import React, { useState } from "react";
import { Search, Clock } from "lucide-react";
import { WorkflowItem } from "@/types/admin/workflow";

interface Props {
  workflows: WorkflowItem[];
}

export function TeacherSubmissionsView({ workflows }: Props) {
  const [search, setSearch] = useState("");

  const filtered = workflows.filter(
    (w) =>
      w.courseTitle.toLowerCase().includes(search.toLowerCase()) ||
      w.teacherName.toLowerCase().includes(search.toLowerCase()) ||
      w.theologicalDomain.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="p-3 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm flex items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#7E8272] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search submitted course or teacher..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
        <div className="text-xs text-[#7E8272] font-semibold">{filtered.length} Submissions</div>
      </div>

      <div className="grid gap-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="p-4 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#EAE8DD] dark:bg-[#2A3122] text-[#292907] dark:text-[#ECE9DD]">
                  {item.courseCode}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#30402C]/10 text-[#30402C] dark:text-[#A9DEA5]">
                  {item.theologicalDomain}
                </span>
              </div>
              <h4 className="font-bold text-sm text-[#292907] dark:text-[#ECE9DD]">{item.courseTitle}</h4>
              <p className="text-xs text-[#7E8272] dark:text-[#A6A89B]">
                Instructor: <span className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{item.teacherName}</span> ({item.teacherEmail})
              </p>
              <div className="text-[11px] text-[#7E8272] flex items-center gap-2 pt-1">
                <Clock className="w-3.5 h-3.5" /> Submitted on {new Date(item.submittedAt).toLocaleDateString()} · Est. completion {item.estimatedCompletion}
              </div>
            </div>

            <div className="flex items-center gap-2 self-end md:self-center">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#D9A441]/15 text-[#927021] dark:text-[#E5B85E]">
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
