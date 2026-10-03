"use client";

import React, { useState } from "react";
import { Globe, Save, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { LanguagesSettings } from "@/types/admin/settings";
import { useAdminSettingsStore } from "@/stores/admin/useAdminSettingsStore";

interface Props {
  initial?: LanguagesSettings;
}

export function LanguagesSettingsForm({ initial }: Props) {
  const [defaultLang, setDefaultLang] = useState(initial?.defaultPlatformLanguage || "Amharic");
  const [saved, setSaved] = useState(false);
  const { updateSettings, isSaving } = useAdminSettingsStore();

  const [locales] = useState([
    { code: "am", name: "አማርኛ (Amharic)", status: "Active", primary: true },
    { code: "gez", name: "ግዕዝ (Ge'ez)", status: "Active", primary: false },
    { code: "en", name: "English", status: "Active", primary: false },
    { code: "ti", name: "ትግርኛ (Tigrinya)", status: "Beta", primary: false },
    { code: "om", name: "Afaan Oromoo", status: "Beta", primary: false },
  ]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await updateSettings({
      languages: { defaultPlatformLanguage: defaultLang },
    });
    if (ok) {
      setSaved(true);
      toast.success("Language settings saved successfully.");
      setTimeout(() => setSaved(false), 2500);
    } else {
      toast.error("Failed to save language settings.");
    }
  };

  return (
    <form onSubmit={handleSave} className="flex-1 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] p-6 space-y-4 shadow-sm">
      <div className="flex items-center gap-2.5 pb-2 border-b border-[#E8E6DC]/70 dark:border-[#2A2F22]">
        <Globe className="w-5 h-5 text-[#30402C] dark:text-[#A9DEA5]" />
        <div>
          <h3 className="font-bold text-sm text-[#292907] dark:text-[#ECE9DD] font-bricolage">Supported Canonical Languages</h3>
          <p className="text-xs text-[#7E8272] dark:text-[#A6A89B]">Configure platform interface languages and liturgical translation tiers.</p>
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">Default Platform Language</label>
        <select
          value={defaultLang}
          onChange={(e) => setDefaultLang(e.target.value)}
          className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
        >
          <option value="Amharic">አማርኛ (Amharic)</option>
          <option value="English">English</option>
          <option value="Geez">ግዕዝ (Ge&apos;ez)</option>
        </select>
      </div>

      <div className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60 pt-2">
        {locales.map((loc) => (
          <div key={loc.code} className="py-2.5 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD]">{loc.name}</div>
              <div className="text-[11px] text-[#7E8272] font-mono">Code: {loc.code}</div>
            </div>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${loc.status === "Active"
                  ? "bg-[#40572D]/10 text-[#40572D]"
                  : "bg-brand-gold/15 text-[#927021]"
                }`}
            >
              {loc.status}
            </span>
          </div>
        ))}
      </div>

      <button
        type="submit"
        disabled={isSaving}
        className="px-4 py-2 rounded-lg bg-[#30402C] hover:bg-[#3D5238] disabled:opacity-60 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
      >
        {isSaving ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
        ) : saved ? (
          <Check className="w-3.5 h-3.5 text-green-300" />
        ) : (
          <Save className="w-3.5 h-3.5" />
        )}
        <span>{isSaving ? "Saving..." : saved ? "Saved" : "Save Changes"}</span>
      </button>
    </form>
  );
}
