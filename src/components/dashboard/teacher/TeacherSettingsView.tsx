"use client";

import React, { useState, useEffect } from "react";
import { useTeacherSettingsStore, useTeacherUIStore } from "@/stores/teacher";
import { ProfileTabContent } from "./settings/ProfileTabContent";
import { SettingsTabContent } from "./settings/SettingsTabContent";
import { useI18n } from "@/i18n";
import { Sparkles, SlidersHorizontal } from "lucide-react";

export function TeacherSettingsView() {
  const { t } = useI18n();
  const { isSimpleMode, toggleSimpleMode } = useTeacherUIStore();
  const [mainTab, setMainTab] = useState<"Profile" | "Settings">("Profile");

  const { settings, fetchSettings, updateSettings } = useTeacherSettingsStore();
  const [localNotifications, setLocalNotifications] = useState<typeof settings extends null ? never : Record<string, boolean> | null>(null);
  const [localLang, setLocalLang] = useState<"English" | "አማርኛ" | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const notifications = (localNotifications as {
    submissions: boolean;
    reviews: boolean;
    reminders: boolean;
    messages: boolean;
    digest: boolean;
  } | null) ?? settings?.notifications ?? {
    submissions: true,
    reviews: true,
    reminders: true,
    messages: true,
    digest: false,
  };
  const lang = localLang ?? settings?.language ?? "English";

  const profileSaveRef = React.useRef<(() => Promise<void>) | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const toggleNotif = (key: keyof typeof notifications) => {
    setLocalNotifications((prev) => ({
      ...notifications,
      ...(prev || {}),
      [key]: !notifications[key],
    }));
  };
  const setLang = (l: "English" | "አማርኛ") => {
    setLocalLang(l);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (mainTab === "Profile") {
        if (profileSaveRef.current) {
          await profileSaveRef.current();
        }
      } else {
        await updateSettings({ notifications, language: lang });
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {
      // Error handled in store
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER SECTION */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            {t("settings.title")}
          </h1>
          <p className="text-xs text-[#77796E] mt-1.5">
            {t("settings.subtitle")}
          </p>
        </div>

        <button
          type="button"
          disabled={isSaving}
          className="px-5 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-xl hover:bg-[#42563A] transition-colors cursor-pointer shadow-sm disabled:opacity-50"
          onClick={handleSave}
        >
          {isSaving ? "Saving..." : saved ? t("settings.saved") : t("settings.saveChanges")}
        </button>
      </section>

      {/* TOP LEVEL TABS */}
      <div className="border-b border-[#E8E6DC] flex gap-6 text-sm font-semibold">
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
            {tab === "Profile" ? t("settings.tabProfile") : t("settings.tabSettings")}
          </button>
        ))}
      </div>

      {mainTab === "Profile" ? (
        <ProfileTabContent onSaveRef={profileSaveRef} />
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#E8E6DC] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FAF9F3] border border-[#E8E6DC] flex items-center justify-center shrink-0">
                {isSimpleMode ? (
                  <Sparkles className="w-5 h-5 text-[#40572D]" />
                ) : (
                  <SlidersHorizontal className="w-5 h-5 text-[#8A5F16]" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-[#292907]">
                    {t("simplePortal.settingsModeCardTitle")}
                  </h2>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EFF2E5] text-[#30402C]">
                    {isSimpleMode ? t("simplePortal.simpleView") : t("simplePortal.fullView")}
                  </span>
                </div>
                <p className="text-xs text-[#77796E] mt-1">
                  {t("simplePortal.teacherSettingsModeCardDesc")}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={toggleSimpleMode}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#30402C] text-white hover:bg-[#42563A] transition-colors shrink-0 cursor-pointer"
            >
              {isSimpleMode ? t("simplePortal.fullView") : t("simplePortal.switchToSimple")}
            </button>
          </div>

          <SettingsTabContent
            notifications={notifications}
            toggleNotif={toggleNotif}
            lang={lang}
            setLang={setLang}
          />
        </div>
      )}
    </div>
  );
}
