"use client";

import React, { useState } from "react";
import { Palette, Save, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { BrandingSettings } from "@/types/admin/settings";
import { useAdminSettingsStore } from "@/stores/admin/useAdminSettingsStore";
import { applyBrandingStyles } from "@/components/BrandingProvider";

interface Props {
  initial: BrandingSettings;
}

export function BrandingSettingsForm({ initial }: Props) {
  const [data, setData] = useState<BrandingSettings>(initial);
  const [saved, setSaved] = useState(false);
  const { updateSettings, isSaving } = useAdminSettingsStore();

  const updateField = (partial: Partial<BrandingSettings>) => {
    const next = { ...data, ...partial };
    setData(next);
    applyBrandingStyles(next);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await updateSettings({ branding: data });
    if (ok) {
      applyBrandingStyles(data);
      setSaved(true);
      toast.success("Branding settings saved successfully.");
      setTimeout(() => setSaved(false), 2500);
    } else {
      toast.error("Failed to save branding settings.");
    }
  };

  return (
    <form onSubmit={handleSave} className="flex-1 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] p-6 space-y-4 shadow-sm">
      <div className="flex items-center gap-2.5 pb-2 border-b border-[#E8E6DC]/70 dark:border-[#2A2F22]">
        <Palette className="w-5 h-5 text-[#30402C] dark:text-[#A9DEA5]" />
        <div>
          <h3 className="font-bold text-sm text-[#292907] dark:text-[#ECE9DD] font-bricolage">Visual Identity & Colors</h3>
          <p className="text-xs text-[#7E8272] dark:text-[#A6A89B]">Configure church palette, portal branding and decorative accents.</p>
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">Portal Title & Tagline</label>
        <input
          type="text"
          value={data.portalTitle}
          onChange={(e) => updateField({ portalTitle: e.target.value })}
          className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
        />
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">Primary Forest Green</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={data.primaryColor}
              onChange={(e) => updateField({ primaryColor: e.target.value })}
              className="w-8 h-8 rounded border border-[#E8E6DC] cursor-pointer"
            />
            <input
              type="text"
              value={data.primaryColor}
              onChange={(e) => updateField({ primaryColor: e.target.value })}
              className="flex-1 px-2.5 py-1.5 text-xs font-mono rounded border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610]"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">Sacred Gold Accent</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={data.goldAccentColor}
              onChange={(e) => updateField({ goldAccentColor: e.target.value })}
              className="w-8 h-8 rounded border border-[#E8E6DC] cursor-pointer"
            />
            <input
              type="text"
              value={data.goldAccentColor}
              onChange={(e) => updateField({ goldAccentColor: e.target.value })}
              className="flex-1 px-2.5 py-1.5 text-xs font-mono rounded border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610]"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">Warm Parchment Shell</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={data.backgroundColor}
              onChange={(e) => updateField({ backgroundColor: e.target.value })}
              className="w-8 h-8 rounded border border-[#E8E6DC] cursor-pointer"
            />
            <input
              type="text"
              value={data.backgroundColor}
              onChange={(e) => updateField({ backgroundColor: e.target.value })}
              className="flex-1 px-2.5 py-1.5 text-xs font-mono rounded border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610]"
            />
          </div>
        </div>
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
