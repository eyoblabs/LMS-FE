"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function SecuritySettingsForm() {
  const [displayName, setDisplayName] = useState("Gubae Orthodox LMS");
  const [defaultLanguage, setDefaultLanguage] = useState("English (Ethiopia)");
  const [adminEmail, setAdminEmail] = useState("admin@gubae.edu.et");
  const [timezone, setTimezone] = useState("Africa/Addis_Ababa");
  const [enableProtection, setEnableProtection] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast.success("Security settings saved successfully.");
    }, 600);
  };

  return (
    <div className="flex-1 bg-white rounded-xl border border-[#E8E6DC] p-6 shadow-sm">
      <div className="mb-6">
        <p className="text-[10px] font-bold tracking-wider text-[#7B8572] uppercase font-manrope">
          CONFIGURATION
        </p>
        <h2 className="text-lg font-bold text-[#1F2C1F] font-bricolage mt-0.5">
          Security settings
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#464F40] font-manrope">
              Display name
            </label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-3.5 py-2 bg-white rounded-lg border border-[#E0DED4] text-xs text-[#202E20] focus:outline-none focus:ring-1 focus:ring-[#2C412A] transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#464F40] font-manrope">
              Default language
            </label>
            <select
              value={defaultLanguage}
              onChange={(e) => setDefaultLanguage(e.target.value)}
              className="w-full px-3.5 py-2 bg-white rounded-lg border border-[#E0DED4] text-xs text-[#202E20] focus:outline-none focus:ring-1 focus:ring-[#2C412A] transition-all"
            >
              <option value="English (Ethiopia)">English (Ethiopia)</option>
              <option value="Amharic">Amharic (አማርኛ)</option>
              <option value="Tigrinya">Tigrinya (ትግርኛ)</option>
              <option value="Afaan Oromoo">Afaan Oromoo</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#464F40] font-manrope">
              Administrator email
            </label>
            <input
              type="email"
              value={adminEmail}
              onChange={(e) => setAdminEmail(e.target.value)}
              className="w-full px-3.5 py-2 bg-white rounded-lg border border-[#E0DED4] text-xs text-[#202E20] focus:outline-none focus:ring-1 focus:ring-[#2C412A] transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#464F40] font-manrope">
              Time zone
            </label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full px-3.5 py-2 bg-white rounded-lg border border-[#E0DED4] text-xs text-[#202E20] focus:outline-none focus:ring-1 focus:ring-[#2C412A] transition-all"
            >
              <option value="Africa/Addis_Ababa">Africa/Addis_Ababa</option>
              <option value="UTC">UTC</option>
              <option value="Europe/London">Europe/London</option>
              <option value="America/New_York">America/New_York</option>
            </select>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-[#F0EFEA]">
          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <button
              type="button"
              role="checkbox"
              aria-checked={enableProtection}
              onClick={() => setEnableProtection(!enableProtection)}
              className={cn(
                "w-4 h-4 rounded border flex items-center justify-center transition-all",
                enableProtection
                  ? "bg-[#203422] border-[#203422] text-white"
                  : "bg-white border-[#C7C5BA]"
              )}
            >
              {enableProtection && <Check className="w-3 h-3 stroke-[3]" />}
            </button>
            <span className="text-xs text-[#2D382B] font-manrope">
              Enable platform protection
            </span>
          </label>

          <button
            type="submit"
            disabled={isSaving}
            className="px-5 py-2 rounded-lg bg-[#203824] hover:bg-[#182A1B] text-white text-xs font-semibold font-manrope transition-all shadow-sm active:scale-95 disabled:opacity-50"
          >
            {isSaving ? "Saving..." : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
