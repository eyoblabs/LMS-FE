"use client";

import React from "react";
import { ArrowUpRight, AlertCircle, CheckCircle2, UserPlus } from "lucide-react";

export function AdminStorageCard() {
  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EBE8DC] shadow-xs flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[10px] font-bold tracking-wider text-[#7B8573] uppercase font-manrope">
            STORAGE
          </span>
          <div className="mt-1">
            <span className="text-xl font-bold font-bricolage text-[#1E281C]">
              6.8 TB
            </span>
            <span className="text-xs text-[#7A8272] ml-1.5 font-manrope">
              of 10 TB
            </span>
          </div>
        </div>

        <button
          type="button"
          className="px-3 py-1.5 bg-[#243624] text-white rounded-lg text-xs font-semibold hover:bg-[#1A281A] transition-colors flex items-center gap-1 cursor-pointer"
        >
          Manage storage →
        </button>
      </div>

      <div className="mt-4">
        <div className="w-full bg-[#EAE8DD] h-2.5 rounded-full overflow-hidden">
          <div className="bg-[#4E6E48] h-full rounded-full w-[68%]" />
        </div>
      </div>
    </div>
  );
}

export function AdminWorkflowQueueCard() {
  const items = [
    { title: "5 Teacher accreditation requests pending", type: "urgent" },
    { title: "3 Liturgical chants audio review required", type: "review" },
    { title: "Server database backup completed", type: "success" },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EBE8DC] shadow-xs font-manrope">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-bold tracking-wider text-[#7B8573] uppercase">
          WORKFLOW QUEUE
        </span>
        <span className="text-xs font-bold text-[#B37B19] bg-[#FAF3E5] px-2 py-0.5 rounded-full">
          Requires attention
        </span>
      </div>

      <div className="space-y-2.5">
        {items.map((it) => (
          <div
            key={it.title}
            className="flex items-center gap-2.5 text-xs text-[#292907] p-2 rounded-lg bg-[#FAF9F5] border border-[#F0EFEA]"
          >
            {it.type === "urgent" && <AlertCircle className="w-4 h-4 text-[#D9A441] shrink-0" />}
            {it.type === "review" && <UserPlus className="w-4 h-4 text-[#436440] shrink-0" />}
            {it.type === "success" && <CheckCircle2 className="w-4 h-4 text-[#3E6B39] shrink-0" />}
            <span className="truncate flex-1 font-medium">{it.title}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#8A9184]" />
          </div>
        ))}
      </div>
    </div>
  );
}
