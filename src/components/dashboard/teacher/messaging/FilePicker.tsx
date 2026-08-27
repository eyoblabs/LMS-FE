"use client";

import React, { useRef } from "react";
import { Image, Paperclip } from "lucide-react";
import { useI18n } from "@/i18n";

interface FilePickerProps {
  onFileSelected: (file: File, type: "photo" | "file") => void;
}

export const FilePicker = ({ onFileSelected }: FilePickerProps) => {
  const { t } = useI18n();
  const photoRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex items-center gap-1">
      <input
        ref={photoRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFileSelected(file, "photo");
          e.target.value = "";
        }}
      />
      <input
        ref={fileRef}
        type="file"
        accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,.csv,.zip,.rar"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFileSelected(file, "file");
          e.target.value = "";
        }}
      />
      <button
        type="button"
        onClick={() => photoRef.current?.click()}
        className="p-2 text-[#77796E] hover:text-[#30402C] hover:bg-[#F0F3E8] rounded-full transition-colors cursor-pointer"
        title={t("messaging.sendPhoto")}
      >
        <Image className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => fileRef.current?.click()}
        className="p-2 text-[#77796E] hover:text-[#30402C] hover:bg-[#F0F3E8] rounded-full transition-colors cursor-pointer"
        title={t("messaging.sendFile")}
      >
        <Paperclip className="w-4 h-4" />
      </button>
    </div>
  );
};
