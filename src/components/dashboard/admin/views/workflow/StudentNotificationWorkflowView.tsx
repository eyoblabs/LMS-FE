"use client";

import React from "react";
import { Bell, CheckCircle2, Mail } from "lucide-react";
import { WorkflowNotificationLog } from "@/types/admin/workflow";

interface Props {
  notifications: WorkflowNotificationLog[];
}

export function StudentNotificationWorkflowView({ notifications }: Props) {
  return (
    <div className="space-y-4">
      <div className="p-4 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm flex items-center justify-between">
        <div>
          <h3 className="font-bold text-sm text-[#292907] dark:text-[#ECE9DD] font-bricolage">
            Automated Student Broadcasts
          </h3>
          <p className="text-xs text-[#7E8272] dark:text-[#A6A89B]">
            Automated notification dispatch when newly published orthodox courses or live class schedules are released.
          </p>
        </div>
        <span className="text-xs text-[#556B3A] dark:text-[#A9DEA5] font-bold">
          {notifications.length} Broadcast Dispatches
        </span>
      </div>

      <div className="grid gap-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            className="p-4 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#F4F1E6] dark:bg-[#273322] flex items-center justify-center text-[#30402C] dark:text-[#A9DEA5]">
                {n.channel === "Email" ? <Mail className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#292907] dark:text-[#ECE9DD]">{n.courseTitle}</h4>
                <p className="text-xs text-[#7E8272]">
                  Channel: <span className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{n.channel}</span> · Audience: {n.audience}
                </p>
                <div className="text-[11px] text-[#7E8272] pt-0.5">
                  Recipients: <b>{n.recipientsCount}</b> · Sent: {new Date(n.sentAt).toLocaleString()}
                </div>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#40572D]/10 text-[#40572D]">
              <CheckCircle2 className="w-3 h-3" /> {n.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
