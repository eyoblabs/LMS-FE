"use client";

import React, { useRef, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { UploadCloud, FileText, X } from "lucide-react";
import { useI18n, type TranslationKey } from "@/i18n";

export interface CourseMaterialItem {
  id: string;
  file: File;
  kind: "manuscript" | "recording" | "notes" | "other";
}

interface Step2AssistedMaterialsProps {
  title: string;
  notes: string;
  files: CourseMaterialItem[];
  onChange: (key: string, value: string) => void;
  onAddFiles: (files: File[]) => void;
  onRemoveFile: (id: string) => void;
  onKindChange: (id: string, kind: CourseMaterialItem["kind"]) => void;
}

const KIND_KEYS: { value: CourseMaterialItem["kind"]; labelKey: TranslationKey }[] = [
  { value: "manuscript", labelKey: "courseCreation.fileKindManuscript" },
  { value: "recording", labelKey: "courseCreation.fileKindRecording" },
  { value: "notes", labelKey: "courseCreation.fileKindNotes" },
  { value: "other", labelKey: "courseCreation.fileKindOther" },
];

export function Step2AssistedMaterials({
  title,
  notes,
  files,
  onChange,
  onAddFiles,
  onRemoveFile,
  onKindChange,
}: Step2AssistedMaterialsProps) {
  const { t } = useI18n();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    onAddFiles(Array.from(fileList));
  };

  return (
    <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1">
      <div>
        <h4 className="text-sm font-bold font-bricolage text-[#292907] dark:text-[#F8F7F0]">
          {t("courseCreation.assistedMaterialsTitle")}
        </h4>
        <p className="text-xs text-[#77796E] dark:text-[#9CA3AF] font-medium leading-relaxed mt-1">
          {t("courseCreation.materialsDesc")}
        </p>
      </div>

      {/* Title */}
      <div className="space-y-1.5">
        <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">
          {t("courseCreation.assistedTitleLabel")} *
        </Label>
        <Input
          value={title}
          onChange={(e) => onChange("title", e.target.value)}
          placeholder={t("courseCreation.assistedTitlePlaceholder")}
          className="h-10 bg-[#FCFCFA] dark:bg-[#1E261B] border-[#C9D1B9] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] placeholder-[#A1A397] dark:placeholder-[#6B7280] text-xs font-medium focus-visible:ring-[#30402C]"
        />
      </div>

      {/* Notes */}
      <div className="space-y-1.5">
        <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">
          {t("courseCreation.assistedNotesLabel")}
        </Label>
        <Textarea
          rows={3}
          value={notes}
          onChange={(e) => onChange("fullDescription", e.target.value)}
          placeholder={t("courseCreation.assistedNotesPlaceholder")}
          className="bg-[#FCFCFA] dark:bg-[#1E261B] border-[#C9D1B9] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] placeholder-[#A1A397] dark:placeholder-[#6B7280] text-xs font-medium focus-visible:ring-[#30402C] resize-none"
        />
      </div>

      {/* Upload dropzone */}
      <div className="space-y-1.5">
        <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">
          {t("courseCreation.materialsLabel")}
        </Label>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            handleFiles(e.dataTransfer.files);
          }}
          onClick={() => inputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-6 bg-[#FCFCFA] dark:bg-[#1E261B] transition-colors cursor-pointer flex flex-col items-center justify-center text-center space-y-2 ${
            dragOver
              ? "border-[#477337] dark:border-[#A3C982] bg-[#EFF4EA] dark:bg-[#253220]"
              : "border-[#C9D1B9] dark:border-[#2A3624] hover:bg-[#F4F6ED] dark:hover:bg-[#253220]"
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-[#E0ECD7] dark:bg-[#253320] text-[#477337] dark:text-[#A3C982] flex items-center justify-center">
            <UploadCloud className="w-6 h-6" />
          </div>
          <p className="text-xs font-bold text-[#292907] dark:text-[#F8F7F0]">
            {t("courseCreation.dropFiles")}
            <span className="text-[#477337] dark:text-[#A3C982] underline">{t("courseCreation.openFilePicker")}</span>
          </p>
          <p className="text-[11px] text-[#77796E] dark:text-[#9CA3AF]">
            {t("courseCreation.assistedUploadHint")}
          </p>
          <input
            ref={inputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>
      </div>

      {/* Selected files list */}
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 p-3 bg-[#FAF9F3] dark:bg-[#182015] border border-[#E8E6DC] dark:border-[#2A3624] rounded-xl"
            >
              <div className="w-9 h-9 rounded-lg bg-[#E0ECD7] dark:bg-[#253320] text-[#477337] dark:text-[#A3C982] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-[#292907] dark:text-[#F8F7F0] truncate">{item.file.name}</p>
                <p className="text-[11px] text-[#77796E] dark:text-[#9CA3AF]">
                  {(item.file.size / 1024 / 1024).toFixed(1)} MB
                </p>
              </div>
              <select
                value={item.kind}
                onChange={(e) => onKindChange(item.id, e.target.value as CourseMaterialItem["kind"])}
                className="h-8 px-2 bg-white dark:bg-[#1E261B] border border-[#D8D8CC] dark:border-[#2A3624] rounded-lg text-xs text-[#38452E] dark:text-[#D1D5DB] font-medium focus:outline-none focus:border-[#30402C] cursor-pointer"
                aria-label={t("courseCreation.fileKindLabel")}
              >
                {KIND_KEYS.map((k) => (
                  <option key={k.value} value={k.value}>{t(k.labelKey)}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => onRemoveFile(item.id)}
                className="text-[#B3261E] hover:text-[#8E1B14] transition-colors cursor-pointer shrink-0"
                aria-label={t("courseCreation.removeFile")}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
