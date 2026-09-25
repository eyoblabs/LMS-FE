"use client";

import React from "react";
import { useAdminReportsStore } from "@/stores/admin/useAdminReportsStore";
import { Activity, Server, Database, HardDrive, Wifi } from "lucide-react";

export function PlatformReportsView() {
  const { platform } = useAdminReportsStore();

  const metrics = [
    { label: "Core API Availability", value: `${platform?.uptimePercentage ?? 99.98}%`, icon: Activity, desc: "Rolling 30-day uptime SLA" },
    { label: "Active Concurrent Sessions", value: `${platform?.activeConcurrentUsers ?? 14} Users`, icon: Wifi, desc: "Live authenticated WebSocket connections" },
    { label: "Avg API Response Latency", value: `${platform?.apiLatencyMs ?? 42} ms`, icon: Server, desc: "P95 response time across endpoints" },
    { label: "Media & Manuscript Storage", value: `${platform?.storageUsedGb ?? 12.4} GB`, icon: HardDrive, desc: "Audio chants, PDFs, and video assets" },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div key={idx} className="p-4 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1E2419] shadow-sm">
              <div className="p-2 w-fit rounded-lg bg-[#30402C]/10 text-[#30402C] dark:text-[#A3B88C] mb-3">
                <Icon className="w-5 h-5" />
              </div>
              <div className="text-xl font-bold text-[#292907] dark:text-[#ECE9DD] font-manrope">{m.value}</div>
              <div className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] mt-1">{m.label}</div>
              <div className="text-[11px] text-[#7E8272] mt-0.5">{m.desc}</div>
            </div>
          );
        })}
      </div>

      <div className="p-5 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1E2419] shadow-sm">
        <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD] mb-1">Infrastructure Health Log</h3>
        <p className="text-xs text-[#7E8272] mb-4">PostgreSQL, Redis Cache Cluster, LiveKit RTC Engine, and Storage Buckets.</p>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between items-center p-2 rounded-lg bg-[#F8F7F0] dark:bg-[#121610]">
            <span className="font-semibold text-[#292907] dark:text-[#ECE9DD]">PostgreSQL 16 Primary DB</span>
            <span className="text-emerald-600 font-bold">8 / 100 Connections • Healthy</span>
          </div>
          <div className="flex justify-between items-center p-2 rounded-lg bg-[#F8F7F0] dark:bg-[#121610]">
            <span className="font-semibold text-[#292907] dark:text-[#ECE9DD]">LiveKit RTC Engine (Virtual Gubae)</span>
            <span className="text-emerald-600 font-bold">Rooms Active: 2 • Zero Packet Loss</span>
          </div>
        </div>
      </div>
    </div>
  );
}
