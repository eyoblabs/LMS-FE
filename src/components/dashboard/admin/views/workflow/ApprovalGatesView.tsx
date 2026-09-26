"use client";

import React from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { WorkflowItem } from "@/types/admin/workflow";

interface Props {
  workflows: WorkflowItem[];
  onAdvance?: (id: string, stage: WorkflowItem["currentStage"]) => void;
}

export function ApprovalGatesView({ workflows, onAdvance }: Props) {
  const approvalItems = workflows.filter((w) => w.currentStage === "approval" || w.status === "Approved");

  return (
    <div className="space-y-4">
      <div className="p-4 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm flex items-center justify-between">
        <div>
          <h3 className="font-bold text-sm text-[#292907] dark:text-[#ECE9DD] font-bricolage">
            Ecclesiastical Review & Canonical Sign-Off
          </h3>
          <p className="text-xs text-[#7E8272] dark:text-[#A6A89B]">
            Courses evaluated by the Gemgami council for dogmatic orthodoxy, liturgical fidelity, and pedagogical clarity.
          </p>
        </div>
        <span className="text-xs text-[#556B3A] dark:text-[#A9DEA5] font-bold">
          {approvalItems.length} In Approval Pipeline
        </span>
      </div>

      <div className="grid gap-3">
        {approvalItems.map((item) => (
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
                Assigned Examiner: <span className="font-semibold text-[#556B3A] dark:text-[#A9DEA5]">{item.assignedGemgamiName || "Council Board"}</span>
              </p>
              {item.reviewNotes && (
                <div className="p-2.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC]/70 dark:border-[#2A2F22] text-xs text-[#7E8272] dark:text-[#A6A89B] italic">
                  &ldquo;{item.reviewNotes}&rdquo;
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 self-end md:self-center">
              {item.status === "Approved" ? (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#40572D]/10 text-[#40572D]">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Canonical Approval Granted
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onAdvance?.(item.id, "publication")}
                  className="px-3.5 py-1.5 rounded-lg bg-[#30402C] hover:bg-[#3D5238] text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" /> Sign-Off & Approve
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
