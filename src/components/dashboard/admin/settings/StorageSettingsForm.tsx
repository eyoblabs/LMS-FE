"use client";

import React, { useState } from "react";
import { HardDrive, Save, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { StorageSettings } from "@/types/admin/settings";
import { useAdminSettingsStore } from "@/stores/admin/useAdminSettingsStore";

interface Props {
  initial: StorageSettings;
}

export function StorageSettingsForm({ initial }: Props) {
  const [data, setData] = useState<StorageSettings>(initial);
  const [saved, setSaved] = useState(false);
  const { updateSettings, isSaving } = useAdminSettingsStore();

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await updateSettings({ storage: data });
    if (ok) {
      setSaved(true);
      toast.success("Storage settings saved successfully.");
      setTimeout(() => setSaved(false), 2500);
    } else {
      toast.error("Failed to save storage settings.");
    }
  };

  return (
    <form onSubmit={handleSave} className="flex-1 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] p-6 space-y-4 shadow-sm">
      <div className="flex items-center gap-2.5 pb-2 border-b border-[#E8E6DC]/70 dark:border-[#2A2F22]">
        <HardDrive className="w-5 h-5 text-[#30402C] dark:text-[#A9DEA5]" />
        <div>
          <h3 className="font-bold text-sm text-[#292907] dark:text-[#ECE9DD] font-bricolage">Storage & Media Delivery</h3>
          <p className="text-xs text-[#7E8272] dark:text-[#A6A89B]">Cloud bucket config, audio lecture asset CDN and backup retention.</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">Storage Provider</label>
          <select
            value={data.provider}
            onChange={(e) => setData({ ...data, provider: e.target.value as StorageSettings["provider"] })}
            className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
          >
            <option value="Wasabi">Wasabi Hot Cloud Storage</option>
            <option value="AWS S3">Amazon Web Services (S3)</option>
            <option value="MinIO">MinIO Object Storage (Self-Hosted)</option>
            <option value="Local Storage">Local Media Volume</option>
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">Bucket Name</label>
          <input
            type="text"
            value={data.bucketName}
            onChange={(e) => setData({ ...data, bucketName: e.target.value })}
            className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">CDN Edge Distribution URL</label>
        <input
          type="text"
          value={data.cdnEndpoint}
          onChange={(e) => setData({ ...data, cdnEndpoint: e.target.value })}
          className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">Max Video / Audio File Size (MB)</label>
          <input
            type="number"
            value={data.maxUploadSizeMb}
            onChange={(e) => setData({ ...data, maxUploadSizeMb: Number(e.target.value) })}
            className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">Backup Retention Window (Days)</label>
          <input
            type="number"
            value={data.backupRetentionDays}
            onChange={(e) => setData({ ...data, backupRetentionDays: Number(e.target.value) })}
            className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
          />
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
