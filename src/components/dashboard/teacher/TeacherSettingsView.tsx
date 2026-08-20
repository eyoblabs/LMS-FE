"use client";

import React, { useState, useEffect } from "react";
import { useTeacherSettingsStore } from "@/stores/teacher";
import { ProfileTabContent } from "./settings/ProfileTabContent";
import { SettingsTabContent } from "./settings/SettingsTabContent";

export function TeacherSettingsView() {
  const [mainTab, setMainTab] = useState<"Profile" | "Settings">("Profile");

  // Settings State
  const [notifications, setNotifications] = useState({
    submissions: true,
    reviews: true,
    reminders: true,
    messages: true,
    digest: false,
  });
  const [lang, setLang] = useState<"English" | "አማርኛ">("English");
  const [saved, setSaved] = useState(false);

  const { settings, fetchSettings, updateSettings } = useTeacherSettingsStore();

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  useEffect(() => {
    if (settings) {
      setNotifications(settings.notifications);
      setLang(settings.language);
    }
  }, [settings]);

  const toggleNotif = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = async () => {
    setSaved(true);
    await updateSettings({ notifications, language: lang });
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER SECTION */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            Settings & Profile
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            Manage your personal information, permissions, and preferences.
          </p>
        </div>

        {mainTab === "Profile" && (
          <button
            type="button"
            className="px-5 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-xl hover:bg-[#42563A] transition-colors cursor-pointer shadow-sm"
            onClick={handleSave}
          >
            {saved ? "✓ Saved" : "Save Changes"}
          </button>
        )}
      </section>

      {/* TOP LEVEL TABS */}
      <div className="border-b border-[#E8E6DC] flex gap-6 text-sm font-semibold mb-6">
        {(["Profile", "Settings"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            className={`pb-3 transition-colors cursor-pointer ${
              mainTab === tab
                ? "border-b-2 border-[#30402C] text-[#292907] font-bold"
                : "text-[#77796E] hover:text-[#292907]"
            }`}
            onClick={() => setMainTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {mainTab === "Profile" ? (
        <ProfileTabContent />
      ) : (
        <SettingsTabContent
          notifications={notifications}
          toggleNotif={toggleNotif}
          lang={lang}
          setLang={setLang}
        />
      )}
    </div>
  );
}
