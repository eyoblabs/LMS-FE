"use client";

import React, { useState } from "react";
import { Search, Clock, CheckCircle2, AlertTriangle, Filter } from "lucide-react";
import { AuditLogItem } from "@/types/admin/auditLogs";

interface Props {
  activities: AuditLogItem[];
}

export function AllActivitiesView({ activities }: Props) {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");

  const filtered = activities.filter((act) => {
    const matchSearch =
      act.action.toLowerCase().includes(search.toLowerCase()) ||
      act.actorName.toLowerCase().includes(search.toLowerCase()) ||
      act.actorEmail.toLowerCase().includes(search.toLowerCase()) ||
      act.targetResource.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "ALL" || act.actorRole === roleFilter;
    return matchSearch && matchRole;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#7E8272] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search activities by action, user or target resource..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-[#7E8272]" />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="text-xs bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] rounded-lg px-2.5 py-1.5 text-[#292907] dark:text-[#ECE9DD]"
          >
            <option value="ALL">All Roles</option>
            <option value="Admin">Admin</option>
            <option value="Teacher">Teacher</option>
            <option value="Gemgami">Gemgami</option>
            <option value="Student">Student</option>
            <option value="System">System</option>
          </select>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">Timestamp</th>
              <th className="py-3 px-4">Actor</th>
              <th className="py-3 px-4">Action</th>
              <th className="py-3 px-4">Target Resource</th>
              <th className="py-3 px-4">IP Address</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60 text-xs">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                <td className="py-3 px-4 text-[#7E8272]">
                  <div className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {new Date(item.timestamp).toLocaleString()}</div>
                </td>
                <td className="py-3 px-4">
                  <div className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{item.actorName}</div>
                  <div className="text-[11px] text-[#7E8272]">{item.actorRole} · {item.actorEmail}</div>
                </td>
                <td className="py-3 px-4 font-medium text-[#292907] dark:text-[#ECE9DD]">{item.action}</td>
                <td className="py-3 px-4 font-mono text-[11px] text-[#556B3A] dark:text-[#A9DEA5]">{item.targetResource}</td>
                <td className="py-3 px-4 text-[#7E8272] font-mono text-[11px]">{item.ipAddress}</td>
                <td className="py-3 px-4">
                  {item.status === "Success" ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#40572D]/10 text-[#40572D]"><CheckCircle2 className="w-3 h-3" /> Success</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-red-500/10 text-red-600"><AlertTriangle className="w-3 h-3" /> {item.status}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
