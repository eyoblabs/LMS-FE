"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const DATA_POINTS = [
  { month: "Aug 25", value: 38 },
  { month: "Sep 25", value: 52 },
  { month: "Oct 25", value: 45 },
  { month: "Nov 25", value: 68 },
  { month: "Dec 25", value: 60 },
  { month: "Jan 26", value: 78 },
  { month: "Feb 26", value: 85 },
  { month: "Mar 26", value: 72 },
  { month: "Apr 26", value: 90 },
  { month: "May 26", value: 84 },
  { month: "Jun 26", value: 95 },
  { month: "Jul 26", value: 100 },
];

export function AdminRevenueChartCard() {
  const [period, setPeriod] = useState("Last 6 months");

  return (
    <div className="bg-white rounded-2xl p-6 border border-[#EBE8DC] shadow-xs flex flex-col justify-between">
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className="text-[10px] font-bold tracking-wider text-[#7B8573] uppercase font-manrope">
            REVENUE OVERVIEW
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <h3 className="text-xl font-bold font-bricolage text-[#1E281C]">
              ETB 2,480,900
            </h3>
            <span className="text-xs font-semibold text-[#3E6B39] font-manrope">
              +12.8%
            </span>
          </div>
        </div>

        <div className="relative">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="appearance-none bg-white border border-[#E0DED4] rounded-lg px-3 py-1.5 pr-8 text-xs font-medium text-[#292907] cursor-pointer hover:bg-black/5 transition-colors focus:outline-none focus:ring-1 focus:ring-[#304831]"
          >
            <option>Last 6 months</option>
            <option>Last 12 months</option>
            <option>Year to date</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7B8272] pointer-events-none" />
        </div>
      </div>

      {/* Bar Chart Area */}
      <div className="h-44 flex items-end justify-between gap-2 pt-6 pb-2 px-2 border-b border-[#F0EFEA]">
        {DATA_POINTS.map((d, i) => (
          <div
            key={d.month}
            className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group cursor-pointer"
          >
            <div
              style={{ height: `${d.value}%` }}
              className="w-full max-w-[28px] bg-[#6B8566] group-hover:bg-[#435F3E] rounded-t-sm transition-all duration-300 relative"
            >
              <div className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-[#1C2C1C] text-white text-[10px] py-0.5 px-1.5 rounded whitespace-nowrap pointer-events-none transition-opacity">
                {d.value}%
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center text-[10px] text-[#8A9184] font-manrope pt-2 px-2">
        <span>Aug 25</span>
        <span>Nov 25</span>
        <span>Feb 26</span>
        <span>Jul 26</span>
      </div>
    </div>
  );
}
