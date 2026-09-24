"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { X, KeyRound, ShieldAlert, Users, Layers, ExternalLink } from "lucide-react";
import { PermissionDefinition } from "@/types/admin/permissions";
import Link from "next/link";

interface AdminPermissionsDetailDrawerProps {
  permission: PermissionDefinition | null;
  isOpen: boolean;
  onClose: () => void;
}

const emptySubscribe = () => () => {};

export function AdminPermissionsDetailDrawer({
  permission,
  isOpen,
  onClose,
}: AdminPermissionsDetailDrawerProps) {
  const [activeTab, setActiveTab] = useState<"Overview" | "Policy">("Overview");
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  if (!mounted || !isOpen || !permission) return null;

  return createPortal(
    <div className="overlay-scope fixed inset-0 z-[99999] flex justify-end transition-all duration-300" onClick={onClose}>
      <div className="absolute inset-0 bg-black/20 backdrop-blur-md" style={{ backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }} />

      <div className="relative w-full max-w-sm sm:max-w-md bg-white dark:bg-[#182016] text-[#292907] dark:text-[#ECE9DD] shadow-2xl flex flex-col h-full z-10 border-l border-[#EFEEE7] dark:border-[#2C3826]" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#EFEEE7] dark:border-[#2A3424] flex items-center justify-between shrink-0 bg-[#FAFAF6] dark:bg-[#1E271B]">
          <h3 className="text-sm font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD] truncate max-w-[280px]">
            {permission.name}
          </h3>
          <button type="button" onClick={onClose} className="w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:text-[#292907] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer" title="Close">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Identity Badge */}
        <div className="px-5 pt-4 pb-3 flex items-center gap-3 shrink-0">
          <div className="w-11 h-11 rounded-xl bg-[#182319] text-[#A2C799] flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
            <KeyRound className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <b className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD] block leading-tight truncate">
              {permission.name}
            </b>
            <code className="text-[11px] text-[#77796E] dark:text-[#9DA694] truncate block font-mono">
              {permission.code}
            </code>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="px-5 border-b border-[#E8E6DC] dark:border-[#2A3424] flex gap-5 text-xs font-semibold shrink-0">
          {(["Overview", "Policy"] as const).map((tab) => (
            <button key={tab} type="button" onClick={() => setActiveTab(tab)} className={`pb-2.5 pt-1 transition-colors cursor-pointer relative ${activeTab === tab ? "text-[#292907] dark:text-[#ECE9DD] font-bold" : "text-[#77796E] dark:text-[#9DA694] hover:text-[#292907] dark:hover:text-[#ECE9DD]"}`}>
              {tab}
              {activeTab === tab && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#292907] dark:bg-[#ECE9DD] rounded-full" />}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs font-manrope">
          {activeTab === "Overview" ? (
            <>
              <div className="p-3.5 rounded-xl bg-[#F8F7F0] dark:bg-[#1E2519] border border-[#E8E6DC] dark:border-[#2A3424] space-y-1.5">
                <p className="font-semibold text-[#1E281C] dark:text-[#ECE9DD]">Capability Description</p>
                <p className="text-[#626A59] dark:text-[#A7B09F] leading-relaxed text-[11px]">{permission.description}</p>
              </div>

              <div className="space-y-2">
                <p className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">Authorized Roles</p>
                <div className="flex flex-wrap gap-1.5">
                  {permission.roles.map((r) => (
                    <span key={r} className="px-2.5 py-1 rounded-lg text-xs font-bold uppercase bg-[#EAECE3] dark:bg-[#20291D] text-[#283C25] dark:text-[#96A886] border border-[#D8DDD0] dark:border-[#2F3D2A]">{r}</span>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FFF8EB] dark:bg-[#2C2417] border border-[#F0D5A8] dark:border-[#4E3D22] text-[#9A6214] dark:text-[#EFC784] space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-xs">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>Risk Profile: {permission.risk}</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  Grants sensitive platform access. Modifications require Administrator clearance and are written to security audit logs.
                </p>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F6F5F0] dark:bg-[#1F271B] border border-[#EBE8DC] dark:border-[#2A3424]">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#556B3A]" />
                  <span className="font-semibold text-xs text-[#1E281C] dark:text-[#ECE9DD]">Live Access Pool</span>
                </div>
                <span className="font-bold text-xs text-[#283C25] dark:text-[#96A886]">{permission.userCount ?? 0} active users</span>
              </div>
            </>
          ) : (
            <div className="space-y-3 text-[11px]">
              <div className="p-3 rounded-xl bg-[#F6F5F0] dark:bg-[#1F271B] border border-[#EBE8DC] dark:border-[#2A3424] space-y-1">
                <div className="flex items-center gap-2 font-bold text-xs text-[#1E281C] dark:text-[#ECE9DD]">
                  <Layers className="w-4 h-4 text-[#556B3A]" />
                  <span>Enforcement Point</span>
                </div>
                <p className="text-[#626A59] dark:text-[#A7B09F]">Evaluated on DRF views and Next.js proxy route middleware through JWT role claim validation.</p>
              </div>
              <div className="p-3 rounded-xl bg-[#F6F5F0] dark:bg-[#1F271B] border border-[#EBE8DC] dark:border-[#2A3424] space-y-1">
                <p className="font-bold text-xs text-[#1E281C] dark:text-[#ECE9DD]">Auditing Schedule</p>
                <p className="text-[#626A59] dark:text-[#A7B09F]">Weekly automated role-drift scan and session token expiration.</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#EFEEE7] dark:border-[#2A3424] bg-[#FAFAF6] dark:bg-[#1E271B]">
          <Link href="/dashboard/admin/users/students" onClick={onClose} className="w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 bg-[#283C25] hover:bg-[#1E2E1B] text-white transition-colors cursor-pointer shadow-xs">
            <ExternalLink className="w-4 h-4" />
            Manage Users with this Role
          </Link>
        </div>
      </div>
    </div>,
    document.body
  );
}
