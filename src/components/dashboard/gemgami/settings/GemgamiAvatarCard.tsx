"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Camera, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { useAuthStore } from "@/stores/authStore";
import { useI18n } from "@/i18n";

export function GemgamiAvatarCard() {
  const { t } = useI18n();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const { user, uploadAvatar } = useAuthStore();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const fullName = user?.name || user?.email || "Theological Reviewer";
  const effectiveAvatar = previewUrl || user?.avatarUrl || user?.avatar;

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file (PNG, JPG, WebP)");
      return;
    }

    const localUrl = URL.createObjectURL(file);
    setPreviewUrl(localUrl);
    setIsUploading(true);

    try {
      const uploadedUrl = await uploadAvatar(file);
      const finalUrl = uploadedUrl || localUrl;
      setPreviewUrl(finalUrl);
      toast.success(t("gemgamiSettings.saveSuccess"));
    } catch (err: unknown) {
      console.error("Failed to upload photo:", err);
      toast.error("Could not upload photo. Using local preview.");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-center gap-6 shadow-xs">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Avatar Circle with Hover Camera Overlay */}
      <div className="relative group shrink-0">
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-[#263622] text-white flex items-center justify-center font-bold text-2xl border-2 border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm">
          {effectiveAvatar ? (
            <Image
              src={effectiveAvatar}
              alt={fullName}
              fill
              unoptimized
              className="object-cover"
            />
          ) : (
            <span className="select-none tracking-wider text-[#E8EFE4]">
              {fullName.slice(0, 2).toUpperCase()}
            </span>
          )}

          {isUploading && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center backdrop-blur-xs">
              <Loader2 className="w-6 h-6 text-white animate-spin" />
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleButtonClick}
          disabled={isUploading}
          title={t("gemgamiSettings.changeAvatar")}
          className="absolute bottom-0 right-0 p-2 rounded-full bg-[#30402C] hover:bg-[#40572D] text-white border-2 border-white dark:border-[#1A2318] shadow-md transition-all active:scale-95 disabled:opacity-50"
        >
          <Camera className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Info & Action Description */}
      <div className="space-y-2 text-center sm:text-left flex-1">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <h2 className="text-lg font-bold text-[#292907] dark:text-[#ECE9DD]">
            {fullName}
          </h2>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 self-center sm:self-auto">
            <ShieldCheck className="w-3 h-3" />
            {t("gemgamiSettings.role")}
          </span>
        </div>
        <p className="text-xs text-[#77796E] dark:text-[#A8AB9D]">
          {user?.email || "Reviewer"}
        </p>
        <p className="text-[11px] text-[#77796E] dark:text-[#A8AB9D]">
          {t("gemgamiSettings.avatarDesc")}
        </p>
      </div>

      <button
        type="button"
        onClick={handleButtonClick}
        disabled={isUploading}
        className="px-4 py-2 text-xs font-bold rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] hover:bg-[#FAF9F5] dark:hover:bg-[#202B1E] text-[#292907] dark:text-[#ECE9DD] flex items-center gap-1.5 transition-colors self-center sm:self-auto"
      >
        <Camera className="w-3.5 h-3.5 text-[#30402C] dark:text-[#D9A441]" />
        {t("gemgamiSettings.changeAvatar")}
      </button>
    </div>
  );
}
