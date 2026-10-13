"use client";

import React, { useRef, useState } from "react";
import { UploadCloud, Loader2 } from "lucide-react";
import { toast } from "sonner";
import axiosInstance from "@/lib/axios";
import { useI18n } from "@/i18n";

interface AssistedMaterialUploaderProps {
  courseId: string;
}

export function AssistedMaterialUploader({ courseId }: AssistedMaterialUploaderProps) {
  const { t } = useI18n();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("kind", "manuscript");

    try {
      await axiosInstance.post(`/api/gemgami/courses/${courseId}/materials`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success(t("gemgamiPublishing.materialsUploadBtn"));
    } catch {
      toast.error(t("gemgamiTeachers.actionFailed"));
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="p-3 rounded-xl border border-dashed border-[#E8E6DC] dark:border-[#2A2F22] bg-[#FAF9F5] dark:bg-[#202B1E] flex items-center justify-between gap-3 text-xs">
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.png,.jpg,.jpeg,.mp3,.wav"
        className="hidden"
        onChange={handleUpload}
      />
      <div>
        <span className="font-bold text-[#292907] dark:text-[#ECE9DD] block">
          {t("gemgamiPublishing.materialsTitle")}
        </span>
        <span className="text-[11px] text-[#77796E] dark:text-[#A8AB9D]">
          {t("gemgamiPublishing.materialsSubtitle")}
        </span>
      </div>

      <button
        type="button"
        disabled={isUploading}
        onClick={() => fileInputRef.current?.click()}
        className="px-3 py-1.5 rounded-lg bg-[#30402C] text-white hover:bg-[#40572D] flex items-center gap-1.5 font-bold shrink-0 shadow-xs"
      >
        {isUploading ? (
          <Loader2 className="w-3 h-3 animate-spin" />
        ) : (
          <UploadCloud className="w-3.5 h-3.5" />
        )}
        {t("gemgamiPublishing.materialsUploadBtn")}
      </button>
    </div>
  );
}
