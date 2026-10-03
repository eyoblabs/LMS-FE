"use client";

import React, { useState } from "react";
import { KeyRound, Globe, Check, AlertCircle } from "lucide-react";
import { useAuthStore } from "@/stores/auth";
import { useI18n } from "@/i18n";

export function StudentSecurityTab() {
  const { language, setLanguage } = useI18n();
  const changePassword = useAuthStore((s) => s.changePassword);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isChangingPass, setIsChangingPass] = useState(false);
  const [passMsg, setPassMsg] = useState<{ text: string; error: boolean } | null>(null);

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setPassMsg({ text: "New passwords do not match", error: true });
      return;
    }
    if (newPassword.length < 8) {
      setPassMsg({ text: "Password must be at least 8 characters", error: true });
      return;
    }
    setIsChangingPass(true);
    setPassMsg(null);
    try {
      const res = await changePassword({
        oldPassword,
        newPassword,
      });
      if (res.success) {
        setPassMsg({ text: "Password changed successfully!", error: false });
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        setPassMsg({ text: res.error || "Failed to update password", error: true });
      }
    } catch {
      setPassMsg({ text: "Incorrect current password or server error", error: true });
    } finally {
      setIsChangingPass(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Password Change Card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#182015] border border-[#E8E6DC]/70 dark:border-[#2A3624]/60 shadow-2xs space-y-4">
        <div className="flex items-center gap-2.5">
          <KeyRound className="w-4 h-4 text-[#D9A441]" />
          <h3 className="text-sm font-bold text-[#1A2016] dark:text-[#ECF0E7]">Change Password</h3>
        </div>

        {passMsg && (
          <div className={`p-3 rounded-xl text-xs flex items-center gap-2 ${passMsg.error ? "bg-red-50 dark:bg-red-950/40 text-red-600" : "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600"}`}>
            {passMsg.error ? <AlertCircle className="w-4 h-4 shrink-0" /> : <Check className="w-4 h-4 shrink-0" />}
            <span>{passMsg.text}</span>
          </div>
        )}

        <form onSubmit={handlePasswordSubmit} className="space-y-3 max-w-md">
          <div>
            <label className="text-xs font-semibold text-[#1A2016] dark:text-[#ECF0E7] block mb-1">Current Password</label>
            <input type="password" required value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#FAFBF5] dark:bg-[#151C12] border border-[#E8E6DC] dark:border-[#2A3624] text-[#1A2016] dark:text-[#ECF0E7] focus:outline-hidden" />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#1A2016] dark:text-[#ECF0E7] block mb-1">New Password</label>
            <input type="password" required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#FAFBF5] dark:bg-[#151C12] border border-[#E8E6DC] dark:border-[#2A3624] text-[#1A2016] dark:text-[#ECF0E7] focus:outline-hidden" />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#1A2016] dark:text-[#ECF0E7] block mb-1">Confirm New Password</label>
            <input type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#FAFBF5] dark:bg-[#151C12] border border-[#E8E6DC] dark:border-[#2A3624] text-[#1A2016] dark:text-[#ECF0E7] focus:outline-hidden" />
          </div>
          <button type="submit" disabled={isChangingPass} className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#30402C] text-white hover:bg-[#3D5238] disabled:opacity-50 transition shadow-2xs">
            {isChangingPass ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>

      {/* Preferences Card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#182015] border border-[#E8E6DC]/70 dark:border-[#2A3624]/60 shadow-2xs space-y-4">
        <div className="flex items-center gap-2.5">
          <Globe className="w-4 h-4 text-[#D9A441]" />
          <h3 className="text-sm font-bold text-[#1A2016] dark:text-[#ECF0E7]">Language & Display</h3>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => setLanguage("am")} className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${language === "am" ? "bg-[#30402C] text-white border-[#30402C]" : "bg-white dark:bg-[#151C12] border-[#E8E6DC] text-[#707669]"}`}>
            አማርኛ (Amharic)
          </button>
          <button type="button" onClick={() => setLanguage("en")} className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${language === "en" ? "bg-[#30402C] text-white border-[#30402C]" : "bg-white dark:bg-[#151C12] border-[#E8E6DC] text-[#707669]"}`}>
            English
          </button>
        </div>
      </div>
    </div>
  );
}
