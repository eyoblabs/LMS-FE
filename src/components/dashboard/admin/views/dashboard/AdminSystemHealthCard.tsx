"use client";

import React from "react";

const HEALTH_ITEMS = [
  { label: "API availability", sla: "99.99%" },
  { label: "Learning delivery", sla: "99.97%" },
  { label: "Payment gateway", sla: "99.91%" },
];

export function AdminSystemHealthCard() {
  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EBE8DC] shadow-xs flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[10px] font-bold tracking-wider text-[#7B8573] uppercase font-manrope">
            SYSTEM HEALTH
          </span>
          <h4 className="text-sm font-bold font-bricolage text-[#1E281C] mt-1">
            All systems operational
          </h4>
        </div>

        <div className="w-11 h-11 rounded-full border-2 border-[#3E6B39] flex items-center justify-center font-bold text-xs text-[#284924] bg-[#F1F6F0]">
          99.9%
        </div>
      </div>

      <div className="mt-4 space-y-2 font-manrope">
        {HEALTH_ITEMS.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between text-xs text-[#525B4C]"
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3E6B39]" />
              <span>{item.label}</span>
            </div>
            <span className="font-semibold text-[#1E281C]">{item.sla}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
