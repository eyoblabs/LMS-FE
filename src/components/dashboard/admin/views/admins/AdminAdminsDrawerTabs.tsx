"use client";

import React from "react";
import { Mail, Phone, Calendar, ShieldCheck, KeyRound } from "lucide-react";
import { AdminPortalUser } from "@/types/admin/adminUser";

export type AdminDrawerTab = "Overview" | "Details" | "Security";

interface AdminAdminsDrawerTabsProps {
  activeTab: AdminDrawerTab;
  adminUser: AdminPortalUser;
}

export function AdminAdminsDrawerTabs({ activeTab, adminUser }: AdminAdminsDrawerTabsProps) {
  if (activeTab === "Overview") {
    return (
      <div className="space-y-4 text-xs font-manrope">
        <div className="bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27] rounded-xl p-4 space-y-2">
          <span className="text-[10px] font-bold text-[#7A8272] uppercase tracking-wider block">
            Administrative Role
          </span>
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-[#20291C] dark:text-[#ECE9DD]">
              {adminUser.isSuperuser ? "Super Administrator" : "Platform Administrator"}
            </span>
          </div>
          <p className="text-[#424A3B] dark:text-[#CAD3C0] text-xs leading-relaxed">
            {adminUser.isSuperuser
              ? "Unrestricted governance access across users, finance, audits, and system configuration."
              : "Standard operations access for managing courses, users, and platform moderation."}
          </p>
        </div>

        <div className="space-y-2">
          <h5 className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD] flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#30402C] dark:text-[#88A87D]" />
            Active Capabilities
          </h5>
          <div className="flex flex-wrap gap-1.5">
            {["User Governance", "Course Oversight", "System Audits", "Notifications"].map((cap, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#F0EFE6] dark:bg-[#2A3525] text-[#293B27] dark:text-[#D5E0CC]">
                {cap}
              </span>
            ))}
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
          <span className="font-semibold ml-auto truncate">{adminUser.email}</span>
        </div>
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27]">
          <Phone className="w-4 h-4 text-[#7A8272]" />
          <span className="text-[#7A8272]">Phone:</span>
          <span className="font-semibold ml-auto">{adminUser.phone || "Not provided"}</span>
        </div>
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27]">
          <Calendar className="w-4 h-4 text-[#7A8272]" />
          <span className="text-[#7A8272]">Provisioned:</span>
          <span className="font-semibold ml-auto">{new Date(adminUser.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 text-xs font-manrope">
      <div className="p-3.5 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27] flex items-center justify-between">
        <div>
          <b className="block text-[#1E281C] dark:text-[#ECE9DD]">Security Clearance</b>
          <span className="text-[11px] text-[#7A8272] dark:text-[#9DA694]">
            {adminUser.isSuperuser ? "Root administrative privileges" : "Staff level clearance"}
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E8E6DC] text-[#292907] flex items-center gap-1">
          <KeyRound className="w-3 h-3" />
          {adminUser.isSuperuser ? "Root" : "Staff"}
        </span>
      </div>

      <div className="p-3.5 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27] flex items-center justify-between">
        <div>
          <b className="block text-[#1E281C] dark:text-[#ECE9DD]">Account Status</b>
          <span className="text-[11px] text-[#7A8272] dark:text-[#9DA694]">
            {adminUser.isActive ? "Administrator is authorized to access portal" : "Access revoked"}
          </span>
        </div>
        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
          adminUser.isActive ? "bg-[#E6F3E6] text-[#285E2B]" : "bg-[#FDECEC] text-[#A62828]"
        }`}>
          {adminUser.isActive ? "Active" : "Suspended"}
        </span>
      </div>
    </div>
  );
}
