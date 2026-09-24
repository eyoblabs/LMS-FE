"use client";

import React from "react";
import { Mail, Phone, Calendar, Shield, Award } from "lucide-react";
import { AdminGemgamiUser } from "@/types/admin/gemgami";

export type GemgamiDrawerTab = "Overview" | "Details" | "Account";

interface AdminGemgamiDrawerTabsProps {
  activeTab: GemgamiDrawerTab;
  reviewer: AdminGemgamiUser;
}

export function AdminGemgamiDrawerTabs({ activeTab, reviewer }: AdminGemgamiDrawerTabsProps) {
  if (activeTab === "Overview") {
    return (
      <div className="space-y-4 text-xs font-manrope">
        {/* Committee Role Card */}
        <div className="bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27] rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#7A8272] uppercase tracking-wider block">
              Committee Scope
            </span>
            <span className="font-bold text-[#916A19] dark:text-[#E4BA60] flex items-center gap-1">
              <Award className="w-3.5 h-3.5" />
              Theological Review Board
            </span>
          </div>
          <p className="text-[#424A3B] dark:text-[#CAD3C0] text-xs leading-relaxed italic">
            {reviewer.bio || "Active theological evaluator verifying syllabus doctrine and canonical accuracy."}
          </p>
        </div>

        {/* Assigned Specialties */}
        <div className="space-y-2">
          <h5 className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD] flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-[#30402C] dark:text-[#88A87D]" />
            Evaluation Tracks & Expertise
          </h5>
          <div className="flex flex-wrap gap-1.5">
            {reviewer.interests?.length ? (
              reviewer.interests.map((subj, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#F0EFE6] dark:bg-[#2A3525] text-[#293B27] dark:text-[#D5E0CC]">
                  {subj}
                </span>
              ))
            ) : (
              <span className="text-xs text-[#7A8272]">General Orthodox Theology</span>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === "Details") {
    return (
      <div className="space-y-2.5 text-xs font-manrope">
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27]">
          <Mail className="w-4 h-4 text-[#7A8272]" />
          <span className="text-[#7A8272]">Email:</span>
          <span className="font-semibold ml-auto truncate">{reviewer.email}</span>
        </div>
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27]">
          <Phone className="w-4 h-4 text-[#7A8272]" />
          <span className="text-[#7A8272]">Phone:</span>
          <span className="font-semibold ml-auto">{reviewer.phone || "Not provided"}</span>
        </div>
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27]">
          <Calendar className="w-4 h-4 text-[#7A8272]" />
          <span className="text-[#7A8272]">Appointed:</span>
          <span className="font-semibold ml-auto">{new Date(reviewer.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 text-xs font-manrope">
      <div className="p-3.5 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27] flex items-center justify-between">
        <div>
          <b className="block text-[#1E281C] dark:text-[#ECE9DD]">Committee Status</b>
          <span className="text-[11px] text-[#7A8272] dark:text-[#9DA694]">
            {reviewer.isActive ? "Authorized reviewer for course submissions" : "Review privileges paused"}
          </span>
        </div>
        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
          reviewer.isActive ? "bg-[#E6F3E6] text-[#285E2B]" : "bg-[#FDECEC] text-[#A62828]"
        }`}>
          {reviewer.isActive ? "Active" : "Suspended"}
        </span>
      </div>
    </div>
  );
}
