"use client";

import React, { useRef, useState } from "react";
import { ArrowDownToLine, FileCheck, X } from "lucide-react";
import { formatStudentFileSize, useI18n } from "@/i18n";

interface AssignmentUploadDropzoneProps {
  file: File | null;
  onFileSelect: (file: File | null) => void;
}

export function AssignmentUploadDropzone({
  file,
  onFileSelect,
}: AssignmentUploadDropzoneProps) {
  const { t, language } = useI18n();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative border-2 border-dashed rounded-xl p-8 sm:p-10 text-center transition-all ${
        isDragOver
          ? "border-[#263622] bg-[#F1F5ED] dark:bg-[#20291B]"
          : "border-[#D8D4C7] dark:border-[#333C2D] bg-[#FAF9F4] dark:bg-[#182015]"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept=".pdf,.png,.jpg,.jpeg,.doc,.docx,.mp3,.wav"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            onFileSelect(e.target.files[0]);
          }
        }}
      />

      {file ? (
        <div className="flex items-center justify-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#232B1E] border border-[#E0DEC8] dark:border-[#384332] rounded-lg">
            <FileCheck className="w-4 h-4 text-[#3E5235] dark:text-[#8EAE80]" />
            <span className="text-xs font-semibold text-[#292F24] dark:text-[#E2E8DC] truncate max-w-xs">
              {file.name}
            </span>
            <span className="text-[11px] text-[#7A8272] dark:text-[#8D9685]">
              ({formatStudentFileSize(file.size, language)})
            </span>
            <button
              type="button"
              onClick={() => onFileSelect(null)}
              aria-label={t("studentAssignments.removeFile")}
              className="ml-2 text-[#7A8272] hover:text-[#C53030] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-[#20271B] border border-[#E2E0D4] dark:border-[#333B2B] text-[#55634E] dark:text-[#9FB790] mx-auto">
            <ArrowDownToLine className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#1E231B] dark:text-[#F3F5EE]">
              {t("studentAssignments.dropFileHere")}
            </p>
            <p className="text-xs text-[#7A8272] dark:text-[#8D9685] mt-1">
              {t("studentAssignments.dropFileHint")}
            </p>
          </div>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center px-4 py-2 bg-white dark:bg-[#222A1D] hover:bg-[#F3F2EA] dark:hover:bg-[#2B3525] border border-[#D5D2C4] dark:border-[#384232] rounded-lg text-xs font-semibold text-[#292E24] dark:text-[#E2E8DC] shadow-xs transition-colors cursor-pointer"
          >
            {t("studentAssignments.chooseFile")}
          </button>
        </div>
      )}
    </div>
  );
}
