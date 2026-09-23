"use client";

import React, { useState, useRef, useEffect } from "react";
import { User, Settings, LogOut, ShieldCheck } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";

export function AdminProfileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuthStore();
  const { setSection } = useAdminUIStore();

  const fullName = user?.name?.trim() || "Dawit Tesfaye";
  const email = user?.email || "dawit.tesfaye@gubae.edu.et";
  const initials =
    fullName
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "DT";

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isOpen]);

  const handleSignOut = async () => {
    setIsOpen(false);
    try {
      await logout();
    } catch {
      // Ignore logout errors
    }
    window.location.href = "/login";
  };

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-8 h-8 rounded-full bg-[#1C2C1C] text-white flex items-center justify-center font-bold text-xs select-none shadow-xs hover:ring-2 hover:ring-[#D9A441] transition-all cursor-pointer"
        aria-label="Admin user menu"
      >
        {initials}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white border border-[#E8E6DC] shadow-xl py-2 z-50 animate-in fade-in duration-100 font-manrope">
          <div className="px-3.5 py-2.5 border-b border-[#F0EFEA]">
            <p className="text-xs font-bold text-[#292907] truncate leading-tight">
              {fullName}
            </p>
            <p className="text-[11px] text-[#7A8272] truncate">{email}</p>
            <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-semibold text-[#304831] bg-[#E9F0E8] px-1.5 py-0.5 rounded-full">
              <ShieldCheck className="w-3 h-3 text-[#D9A441]" />
              Super Administrator
            </span>
          </div>

          <div className="py-1">
            <button
              type="button"
              onClick={() => {
                setSection("settings");
                setIsOpen(false);
              }}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-[#292907] hover:bg-[#F8F7F0] transition-colors text-left"
            >
              <Settings className="w-3.5 h-3.5 text-[#7A8272]" />
              System Settings
            </button>
          </div>

          <div className="border-t border-[#F0EFEA] pt-1">
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-[#B83A38] hover:bg-[#FDF2F2] transition-colors text-left font-medium"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
