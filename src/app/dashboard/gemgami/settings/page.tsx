"use client";

import React, { useState } from "react";
import { useI18n } from "@/i18n";
import { Settings, Globe, Bell, ShieldCheck, Save, Type } from "lucide-react";
import { toast } from "sonner";
import { useGemgamiUIStore } from "@/stores/gemgami/useGemgamiUIStore";
import { GemgamiAvatarCard } from "@/components/dashboard/gemgami/settings/GemgamiAvatarCard";

export default function GemgamiSettingsPage() {
  const { t, language, setLanguage } = useI18n();
  const { isLargeText, toggleLargeText } = useGemgamiUIStore();
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [liveAlerts, setLiveAlerts] = useState(true);
  const [forumAlerts, setForumAlerts] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t("gemgamiSettings.saveSuccess"));
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] text-[#30402C] dark:text-[#D9A441]">
              <Settings className="w-5 h-5" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiSettings.pageTitle")}
            </h1>
          </div>
          <p className="text-xs text-[#77796E] dark:text-[#A8AB9D]">
            {t("gemgamiSettings.pageSubtitle")}
          </p>
        </div>
      </div>

      {/* Profile Picture Card */}
      <GemgamiAvatarCard />

      {/* Comfortable Reading Size (Large Text) */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] text-[#30402C] dark:text-[#D9A441] shrink-0">
            <Type className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">
                {t("simplePortal.largeTextSettingsTitle")}
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FAF9F5] dark:bg-[#202B1E] text-[#5A6B52] dark:text-[#A8AB9D] border border-[#E8E6DC] dark:border-[#2A2F22]">
                {isLargeText ? t("simplePortal.largeText") : t("simplePortal.normalText")}
              </span>
            </div>
            <p className="text-xs text-[#77796E] dark:text-[#A8AB9D] mt-0.5">
              {t("simplePortal.largeTextSettingsDesc")}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={toggleLargeText}
          aria-pressed={isLargeText}
          className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors shrink-0 cursor-pointer ${
            isLargeText
              ? "bg-[#30402C] text-white border-[#30402C]"
              : "bg-[#FAF9F5] dark:bg-[#202B1E] border-[#E8E6DC] dark:border-[#2A2F22] text-[#292907] dark:text-[#ECE9DD] hover:bg-[#EFF2E5]"
          }`}
        >
          {isLargeText ? t("simplePortal.largeTextToggleOff") : t("simplePortal.largeTextToggleOn")}
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Language Selection */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#30402C] dark:text-[#D9A441]" />
            <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">
              Language & Localization
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-3 max-w-sm">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
                language === "en"
                  ? "bg-[#30402C] text-white border-[#30402C] shadow-xs"
                  : "bg-[#FAF9F5] dark:bg-[#202B1E] border-[#E8E6DC] dark:border-[#2A2F22] text-[#292907] dark:text-[#ECE9DD]"
              }`}
            >
              English (US)
            </button>
            <button
              type="button"
              onClick={() => setLanguage("am")}
              className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
                language === "am"
                  ? "bg-[#30402C] text-white border-[#30402C] shadow-xs"
                  : "bg-[#FAF9F5] dark:bg-[#202B1E] border-[#E8E6DC] dark:border-[#2A2F22] text-[#292907] dark:text-[#ECE9DD]"
              }`}
            >
              አማርኛ (Amharic)
            </button>
          </div>
        </div>

        {/* Committee Credentials */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiSettings.securityTitle")}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22]">
              <span className="text-[10px] text-[#77796E] dark:text-[#A8AB9D] block">
                {t("gemgamiSettings.role")}
              </span>
              <span className="font-bold text-[#292907] dark:text-[#ECE9DD]">Theological Reviewer (ገምጋሚ)</span>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22]">
              <span className="text-[10px] text-[#77796E] dark:text-[#A8AB9D] block">
                {t("gemgamiSettings.theologicalField")}
              </span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">Gate 1 Clearance Authorized</span>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#30402C] dark:text-[#D9A441]" />
            <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiSettings.notificationsTitle")}
            </h3>
          </div>
          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] cursor-pointer">
              <div>
                <span className="font-bold text-[#292907] dark:text-[#ECE9DD] block">
                  {t("gemgamiSettings.notifUrgentReviews")}
                </span>
                <span className="text-[11px] text-[#77796E] dark:text-[#A8AB9D]">Receive instant alerts when content is queued for theological review</span>
              </div>
              <input type="checkbox" checked={emailAlerts} onChange={(e) => setEmailAlerts(e.target.checked)} className="rounded accent-[#30402C]" />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] cursor-pointer">
              <div>
                <span className="font-bold text-[#292907] dark:text-[#ECE9DD] block">
                  {t("gemgamiSettings.notifLiveClearances")}
                </span>
                <span className="text-[11px] text-[#77796E] dark:text-[#A8AB9D]">Notify when upcoming live sessions require broadcast clearance</span>
              </div>
              <input type="checkbox" checked={liveAlerts} onChange={(e) => setLiveAlerts(e.target.checked)} className="rounded accent-[#30402C]" />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] cursor-pointer">
              <div>
                <span className="font-bold text-[#292907] dark:text-[#ECE9DD] block">
                  {t("gemgamiSettings.notifDiscussions")}
                </span>
                <span className="text-[11px] text-[#77796E] dark:text-[#A8AB9D]">Notify when doctrinal disputes or violations are reported</span>
              </div>
              <input type="checkbox" checked={forumAlerts} onChange={(e) => setForumAlerts(e.target.checked)} className="rounded accent-[#30402C]" />
            </label>
          </div>
        </div>

        {/* Submit button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2 text-xs font-bold rounded-xl bg-[#30402C] hover:bg-[#40572D] text-white flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Save className="w-3.5 h-3.5" />
            {t("gemgamiSettings.saveChanges")}
          </button>
        </div>
      </form>
    </div>
  );
}
