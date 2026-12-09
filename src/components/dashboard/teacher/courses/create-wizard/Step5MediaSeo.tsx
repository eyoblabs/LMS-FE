"use client";

import React, { useState, useEffect, useRef } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { UploadCloud, CheckCircle2, RefreshCw, Trash2, AlertCircle } from "lucide-react";
import { useI18n } from "@/i18n";

interface Step5MediaSeoProps {
  thumbnail: File | null;
  onThumbnailChange: (file: File | null) => void;
  seoTitle: string;
  seoKeywords: string;
  seoDescription: string;
  onChange: (key: string, value: string) => void;
  errorMessage?: string | null;
  hideSeo?: boolean;
}

export function Step5MediaSeo({
  thumbnail,
  onThumbnailChange,
  seoTitle,
  seoKeywords,
  seoDescription,
  onChange,
  errorMessage,
  hideSeo = false,
}: Step5MediaSeoProps) {
  const { t } = useI18n();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const previewUrl = React.useMemo(() => {
    if (!thumbnail) return null;
    return URL.createObjectURL(thumbnail);
  }, [thumbnail]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const processFile = (file: File | undefined) => {
    if (!file) return;
    setLocalError(null);

    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      setLocalError(t("courseCreation.thumbnailInvalidType"));
      return;
    }

    const MAX_SIZE = 5 * 1024 * 1024; // 5MB
    if (file.size > MAX_SIZE) {
      setLocalError(t("courseCreation.thumbnailTooLarge"));
      return;
    }

    onThumbnailChange(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    processFile(file);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    processFile(file);
  };

  const displayError = localError || errorMessage;

  return (
    <div className="space-y-5 max-h-[55vh] overflow-y-auto pr-1">
      {/* Thumbnail Upload Section */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8] flex items-center gap-1">
            <span>{t("courseCreation.thumbnailLabel")}</span>
            <span className="text-[#B3261E] dark:text-[#F87171]">*</span>
          </Label>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#B3261E]/10 dark:bg-[#B3261E]/20 text-[#B3261E] dark:text-[#F87171] uppercase tracking-wider">
            {t("courseCreation.thumbnailBadgeRequired")}
          </span>
        </div>

        {thumbnail && previewUrl ? (
          /* Thumbnail Preview Card */
          <div className="border border-[#C9D1B9] dark:border-[#2A3624] rounded-2xl p-4 bg-[#FCFCFA] dark:bg-[#1E261B] space-y-3">
            <div className="relative w-full aspect-video max-h-52 rounded-xl overflow-hidden bg-black/5 dark:bg-black/30 border border-[#E8E6DC] dark:border-[#2A3624]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt="Course thumbnail preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#30402C]/90 text-white text-[11px] font-bold backdrop-blur-xs shadow-xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#A3C982]" />
                {t("courseCreation.thumbnailReady")}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-[#292907] dark:text-[#F8F7F0] truncate">
                  {thumbnail.name}
                </p>
                <p className="text-[11px] text-[#77796E] dark:text-[#9CA3AF] mt-0.5">
                  {(thumbnail.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1.5 bg-white dark:bg-[#151C12] border border-[#D8D8CC] dark:border-[#2A3624] text-[#38452E] dark:text-[#D1D5DB] hover:bg-gray-50 dark:hover:bg-[#253220] rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3 h-3" />
                  {t("courseCreation.thumbnailChange")}
                </button>
                <button
                  type="button"
                  onClick={() => onThumbnailChange(null)}
                  className="px-3 py-1.5 bg-white dark:bg-[#151C12] border border-[#E8E6DC] dark:border-[#2A3624] text-[#B3261E] dark:text-[#F87171] hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Trash2 className="w-3 h-3" />
                  {t("courseCreation.thumbnailRemove")}
                </button>
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
        ) : (
          /* Upload banner dropzone */
          <div className="space-y-1.5">
            <label
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-6 transition-colors cursor-pointer flex flex-col items-center justify-center text-center space-y-2 ${
                displayError
                  ? "border-[#B3261E] dark:border-[#B3261E] bg-[#FFF5F5] dark:bg-[#251515]"
                  : dragOver
                  ? "border-[#477337] dark:border-[#A3C982] bg-[#EFF4EA] dark:bg-[#253220]"
                  : "border-[#C9D1B9] dark:border-[#2A3624] bg-[#FCFCFA] dark:bg-[#1E261B] hover:bg-[#F4F6ED] dark:hover:bg-[#253220]"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  displayError
                    ? "bg-[#FDE8E8] dark:bg-[#3D1A1A] text-[#B3261E] dark:text-[#F87171]"
                    : "bg-[#E0ECD7] dark:bg-[#253320] text-[#477337] dark:text-[#A3C982]"
                }`}
              >
                <UploadCloud className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#292907] dark:text-[#F8F7F0]">
                  {t("courseCreation.dragDropText")}
                  <span className="text-[#477337] dark:text-[#A3C982] underline">
                    {t("courseCreation.browseFiles")}
                  </span>
                </p>
                <p className="text-[11px] text-[#77796E] dark:text-[#9CA3AF] mt-0.5">
                  {t("courseCreation.uploadHint")}
                </p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>

            {displayError && (
              <p className="text-xs text-[#B3261E] dark:text-[#F87171] font-medium flex items-center gap-1.5 pt-0.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{displayError}</span>
              </p>
            )}
          </div>
        )}
      </div>

      {!hideSeo && (
        <>
          {/* SEO Title & Keywords */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">
                {t("courseCreation.seoTitleLabel")}
              </Label>
              <Input
                value={seoTitle}
                onChange={(e) => onChange("seoTitle", e.target.value)}
                placeholder={t("courseCreation.seoTitlePlaceholder")}
                className="h-10 bg-[#FCFCFA] dark:bg-[#1E261B] border-[#C9D1B9] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] placeholder-[#A1A397] dark:placeholder-[#6B7280] text-xs font-medium focus-visible:ring-[#30402C]"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">
                {t("courseCreation.seoKeywordsLabel")}
              </Label>
              <Input
                value={seoKeywords}
                onChange={(e) => onChange("seoKeywords", e.target.value)}
                placeholder={t("courseCreation.seoKeywordsPlaceholder")}
                className="h-10 bg-[#FCFCFA] dark:bg-[#1E261B] border-[#C9D1B9] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] placeholder-[#A1A397] dark:placeholder-[#6B7280] text-xs font-medium focus-visible:ring-[#30402C]"
              />
            </div>
          </div>

          {/* SEO meta description */}
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">
              {t("courseCreation.seoDescLabel")}
            </Label>
            <Textarea
              rows={3}
              value={seoDescription}
              onChange={(e) => onChange("seoDescription", e.target.value)}
              placeholder={t("courseCreation.seoDescPlaceholder")}
              className="bg-[#FCFCFA] dark:bg-[#1E261B] border-[#C9D1B9] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] placeholder-[#A1A397] dark:placeholder-[#6B7280] text-xs font-medium focus-visible:ring-[#30402C] resize-none"
            />
          </div>
        </>
      )}
    </div>
  );
}
