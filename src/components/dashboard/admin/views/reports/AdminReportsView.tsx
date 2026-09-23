"use client";

import React from "react";
import { Download, Share2 } from "lucide-react";

interface AdminReportsViewProps {
  title: string;
}

const REPORT_BARS = [45, 60, 68, 52, 75, 70, 88, 82, 94];

export function AdminReportsView({ title }: AdminReportsViewProps) {
  return (
    <div className="space-y-6 font-manrope">
      <div>
        <h2 className="text-2xl font-bold font-bricolage text-[#1E281C] capitalize">
          {title}
        </h2>
        <p className="text-xs text-[#7A8272]">
          Manage and govern your platform&apos;s {title.toLowerCase()}.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Report Card */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-[#EBE8DC] shadow-xs flex flex-col justify-between">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="text-[10px] font-bold tracking-wider text-[#7B8573] uppercase">
                {title.toUpperCase()} REPORT
              </span>
              <h3 className="text-xl font-bold font-bricolage text-[#1E281C] mt-1">
                Performance snapshot
              </h3>
            </div>

            <button
              type="button"
              className="px-3.5 py-1.5 bg-white border border-[#E0DED4] rounded-lg text-xs font-semibold text-[#292907] hover:bg-black/5 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#7B8272]" />
              Export
            </button>
          </div>

          {/* Bar Chart Graphic */}
          <div className="h-52 flex items-end justify-between gap-3 pt-6 pb-2 px-4 border-b border-[#F0EFEA]">
            {REPORT_BARS.map((height, idx) => (
              <div
                key={idx}
                style={{ height: `${height}%` }}
                className="flex-1 bg-[#6D8768] hover:bg-[#496544] rounded-t-sm transition-all duration-200 cursor-pointer"
              />
            ))}
          </div>

          {/* Bottom Counters */}
          <div className="grid grid-cols-3 gap-4 pt-4 text-center">
            <div>
              <p className="text-xl font-bold font-bricolage text-[#1E281C]">
                18,642
              </p>
              <p className="text-[11px] text-[#7A8272]">Total records</p>
            </div>
            <div>
              <p className="text-xl font-bold font-bricolage text-[#1E281C]">74%</p>
              <p className="text-[11px] text-[#7A8272]">Engagement</p>
            </div>
            <div>
              <p className="text-xl font-bold font-bricolage text-[#3E6B39]">
                +12.8%
              </p>
              <p className="text-[11px] text-[#7A8272]">Growth</p>
            </div>
          </div>
        </div>

        {/* Insight Card */}
        <div className="bg-[#EBF1EA] rounded-2xl p-6 border border-[#D5E0D4] flex flex-col justify-between shadow-xs">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-[#4E6B4B] uppercase">
              INSIGHT
            </span>
            <h4 className="text-lg font-bold font-bricolage text-[#1E281C] mt-2 mb-2 leading-snug">
              Learning activity is trending upward.
            </h4>
            <p className="text-xs text-[#52634F] leading-relaxed">
              Course completion rose 12.8% this month, led by Ge&apos;ez language and
              church music programs.
            </p>
          </div>

          <div className="pt-6">
            <button
              type="button"
              className="px-4 py-2 bg-[#2D452C] text-white rounded-xl text-xs font-semibold hover:bg-[#1E301D] transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share insight
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
