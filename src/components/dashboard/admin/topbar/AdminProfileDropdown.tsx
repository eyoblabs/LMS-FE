"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { AdminProfileDropdownMenu } from "./AdminProfileDropdownMenu";

interface AdminProfileDropdownProps {
  onOpenHelp: () => void;
}

export function AdminProfileDropdown({ onOpenHelp }: AdminProfileDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuthStore();

  const fullName = user?.name?.trim() || "Eyob Geremew";
  const email = user?.email || "eyobgeremew618@gmail.com";
  const userInitials =
    fullName
      .split(" ")
      .filter(Boolean)
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "EG";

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
      // Ignore network errors and still navigate to login
    }
    window.location.href = "/login";
  };

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1.5 bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] rounded-full p-1 pl-1 pr-2.5 cursor-pointer hover:bg-gray-50 dark:hover:bg-[#2B3325] transition-colors ${
          isOpen ? "ring-2 ring-[#7B9860]/40" : ""
        }`}
        aria-label="User profile menu"
      >
        <div className="w-7 h-7 rounded-full bg-[#1D2B20] text-white flex items-center justify-center text-xs font-bold overflow-hidden relative shadow-xs">
          {user?.avatarUrl ? (
            <Image src={user.avatarUrl} alt={fullName} fill className="object-cover" />
          ) : (
            userInitials
          )}
        </div>
        <ChevronDown
          className={`w-3.5 h-3.5 text-gray-500 dark:text-[#A8AB9D] transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <AdminProfileDropdownMenu
          fullName={fullName}
          email={email}
          onClose={() => setIsOpen(false)}
          onSignOut={handleSignOut}
          onOpenHelp={onOpenHelp}
        />
      )}
    </div>
  );
}
