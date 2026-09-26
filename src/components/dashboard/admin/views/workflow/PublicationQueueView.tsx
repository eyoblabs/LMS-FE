"use client";

import React from "react";
import { Globe, Clock } from "lucide-react";
import { WorkflowItem } from "@/types/admin/workflow";

interface Props {
  workflows: WorkflowItem[];
  onPublish?: (id: string) => void;
}

export function PublicationQueueView({ workflows, onPublish }: Props) {
  const pubItems = workflows.filter((w) => w.currentStage === "publication" || w.status === "Published");

  return (
    <div className="space-y-4">
      <div className="p-4 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm flex items-center justify-between">
        <div>
          <h3 className="font-bold text-sm text-[#292907] dark:text-[#ECE9DD] font-bricolage">
            Live Publication & Student Availability
          </h3>
          <p className="text-xs text-[#7E8272] dark:text-[#A6A89B]">
            Once fully ratified by the ecclesiastical committee, approved courses are pushed to the student catalog and student enrollment is opened.
          </p>
        </div>
        <span className="text-xs text-[#40572D] font-bold">{pubItems.length} In Release Queue</span>
      </div>

      <div className="grid gap-3">
        {pubItems.map((item) => (
          <div
            key={item.id}
            className="p-4 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#EAE8DD] dark:bg-[#2A3122] text-[#292907] dark:text-[#ECE9DD]">
                  {item.courseCode}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#D9A441]/15 text-[#927021] dark:text-[#E5B85E]">
                  Ready for Catalog
                </span>
              </div>
              <h4 className="font-bold text-sm text-[#292907] dark:text-[#ECE9DD]">{item.courseTitle}</h4>
              <p className="text-xs text-[#7E8272]">
                Faculty: <span className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{item.teacherName}</span> · Sign-off: {item.assignedGemgamiName}
              </p>
              <div className="text-[11px] text-[#7E8272] flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" /> Scheduled for release: {item.estimatedCompletion}
              </div>
            </div>

            <div className="flex items-center gap-2 self-end md:self-center">
              <button
                type="button"
                onClick={() => onPublish?.(item.id)}
                className="px-3.5 py-1.5 rounded-lg bg-[#30402C] hover:bg-[#3D5238] text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" /> Publish to Catalog
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
