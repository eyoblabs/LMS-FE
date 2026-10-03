"use client";

import React, { useState } from "react";
import { Award, Save, Check, QrCode, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { CertificateSettings } from "@/types/admin/settings";
import { useAdminSettingsStore } from "@/stores/admin/useAdminSettingsStore";

interface Props {
  initial: CertificateSettings;
}

export function CertificatesSettingsForm({ initial }: Props) {
  const [data, setData] = useState<CertificateSettings>(initial);
  const [saved, setSaved] = useState(false);
  const { updateSettings, isSaving } = useAdminSettingsStore();

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await updateSettings({ certificates: data });
    if (ok) {
      setSaved(true);
      toast.success("Certificate template settings saved successfully.");
      setTimeout(() => setSaved(false), 2500);
    } else {
      toast.error("Failed to save certificate template settings.");
    }
  };

  return (
    <form onSubmit={handleSave} className="flex-1 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] p-6 space-y-4 shadow-sm">
      <div className="flex items-center gap-2.5 pb-2 border-b border-[#E8E6DC]/70 dark:border-[#2A2F22]">
        <Award className="w-5 h-5 text-[#30402C] dark:text-[#A9DEA5]" />
        <div>
          <h3 className="font-bold text-sm text-[#292907] dark:text-[#ECE9DD] font-bricolage">Certificate Authority & Signatures</h3>
          <p className="text-xs text-[#7E8272] dark:text-[#A6A89B]">Canonical signatories, validation seals and graduate credentials.</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">Signatory 1 (Holy Synod / Patriarchate)</label>
          <input
            type="text"
            value={data.signatoryOneName}
            onChange={(e) => setData({ ...data, signatoryOneName: e.target.value })}
            className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">Signatory 1 Title</label>
          <input
            type="text"
            value={data.signatoryOneTitle}
            onChange={(e) => setData({ ...data, signatoryOneTitle: e.target.value })}
            className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">Signatory 2 (Dean / Academic Master)</label>
          <input
            type="text"
            value={data.signatoryTwoName}
            onChange={(e) => setData({ ...data, signatoryTwoName: e.target.value })}
            className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">Signatory 2 Title</label>
          <input
            type="text"
            value={data.signatoryTwoTitle}
            onChange={(e) => setData({ ...data, signatoryTwoTitle: e.target.value })}
            className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">Certificate Security Watermark Seal</label>
        <input
          type="text"
          value={data.certificateWatermarkText}
          onChange={(e) => setData({ ...data, certificateWatermarkText: e.target.value })}
          className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
        />
      </div>

      <div className="flex items-center gap-2 pt-1">
        <input
          type="checkbox"
          id="includeQr"
          checked={data.includeQrValidation}
          onChange={(e) => setData({ ...data, includeQrValidation: e.target.checked })}
          className="rounded border-[#E8E6DC] text-[#30402C] focus:ring-[#30402C]"
        />
        <label htmlFor="includeQr" className="text-xs text-[#292907] dark:text-[#ECE9DD] font-semibold flex items-center gap-1.5 cursor-pointer">
          <QrCode className="w-4 h-4 text-[#556B3A]" /> Include cryptographic QR verification stamp on issued certificates
        </label>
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
