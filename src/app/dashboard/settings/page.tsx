"use client";

import React, { useState } from "react";
import { User as UserIcon, Shield } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import { SettingsSkeleton } from "@/components/dashboard/student/settings/SettingsSkeleton";
import { StudentSecurityTab } from "@/components/dashboard/student/settings/StudentSecurityTab";
import { ProfileForm } from "@/components/dashboard/student/settings/ProfileForm";
import { useI18n } from "@/i18n";

export default function StudentSettingsPage() {
  const { ready, allowed } = useRoleGuard(["student", "committee", "admission"]);
  const user = useAuthStore((s) => s.user);
  const [tab, setTab] = useState<"profile" | "security">("profile");
  const { language } = useI18n();
  const isAm = language === "am";

  if (!ready || !allowed) return <SettingsSkeleton />;

  return (
    <div className="space-y-6 pb-12 max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bricolage font-bold text-[#1A2016] dark:text-[#ECF0E7]">
          {isAm ? "መገለጫ እና ማስተካከያ" : "Profile & Settings"}
        </h1>
        <p className="text-xs sm:text-sm text-[#707669] dark:text-[#A4AB9D] mt-1">
          {isAm ? "የግል ዝርዝሮችን፣ መረጃዎችን እና የመማሪያ ምርጫዎችን ያስተዳድሩ።" : "Manage your personal details, credentials, and learning preferences."}
        </p>
      </div>

      <div className="flex items-center gap-2 border-b border-[#E8E6DC] dark:border-[#2A3624] pb-3">
        <button
          onClick={() => setTab("profile")}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
            tab === "profile" ? "bg-[#30402C] text-white" : "bg-white/80 dark:bg-[#1E261B] text-[#707669] hover:bg-[#F5F4EE]"
          }`}
        >
          <UserIcon className="w-3.5 h-3.5" /> {isAm ? "የመገለጫ ዝርዝሮች" : "Profile Details"}
        </button>
        <button
          onClick={() => setTab("security")}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
            tab === "security" ? "bg-[#30402C] text-white" : "bg-white/80 dark:bg-[#1E261B] text-[#707669] hover:bg-[#F5F4EE]"
          }`}
        >
          <Shield className="w-3.5 h-3.5" /> {isAm ? "ደህንነት እና ምርጫዎች" : "Security & Preferences"}
        </button>
      </div>

      {tab === "profile" ? (
        user ? <ProfileForm key={user.id} user={user} /> : null
      ) : (
        <StudentSecurityTab />
      )}
    </div>
  );
}
