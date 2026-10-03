"use client";

import React, { useState } from "react";
import { Link2, Save, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { IntegrationSettings } from "@/types/admin/settings";
import { useAdminSettingsStore } from "@/stores/admin/useAdminSettingsStore";

interface Props {
  initial: IntegrationSettings;
}

export function IntegrationsSettingsForm({ initial }: Props) {
  const [data, setData] = useState<IntegrationSettings>(initial);
  const [saved, setSaved] = useState(false);
  const { updateSettings, isSaving } = useAdminSettingsStore();

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await updateSettings({ integrations: data });
    if (ok) {
      setSaved(true);
      toast.success("Integration settings saved successfully.");
      setTimeout(() => setSaved(false), 2500);
    } else {
      toast.error("Failed to save integration settings.");
    }
  };

  return (
    <form onSubmit={handleSave} className="flex-1 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] p-6 space-y-4 shadow-sm">
      <div className="flex items-center gap-2.5 pb-2 border-b border-[#E8E6DC]/70 dark:border-[#2A2F22]">
        <Link2 className="w-5 h-5 text-[#30402C] dark:text-[#A9DEA5]" />
        <div>
          <h3 className="font-bold text-sm text-[#292907] dark:text-[#ECE9DD] font-bricolage">Third-Party Integrations</h3>
          <p className="text-xs text-[#7E8272] dark:text-[#A6A89B]">Payment gateway keys, LiveKit conferencing and search engines.</p>
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">Chapa Payment Gateway Public Key</label>
        <input
          type="text"
          value={data.chapaPublicKey}
          onChange={(e) => setData({ ...data, chapaPublicKey: e.target.value })}
          className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">LiveKit Virtual Class Server</label>
          <input
            type="text"
            value={data.livekitHost}
            onChange={(e) => setData({ ...data, livekitHost: e.target.value })}
            className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">Meilisearch Index Server</label>
          <input
            type="text"
            value={data.meilisearchHost}
            onChange={(e) => setData({ ...data, meilisearchHost: e.target.value })}
            className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">SMTP Outgoing Host</label>
          <input
            type="text"
            value={data.smtpServer}
            onChange={(e) => setData({ ...data, smtpServer: e.target.value })}
            className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">SMTP Port</label>
          <input
            type="number"
            value={data.smtpPort}
            onChange={(e) => setData({ ...data, smtpPort: Number(e.target.value) })}
            className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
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
