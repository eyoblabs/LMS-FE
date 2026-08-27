"use client";

import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { UploadCloud } from "lucide-react";
import { useI18n } from "@/i18n";

interface Step5MediaSeoProps {
  seoTitle: string;
  seoKeywords: string;
  seoDescription: string;
  onChange: (key: string, value: string) => void;
}

export function Step5MediaSeo({
  seoTitle,
  seoKeywords,
  seoDescription,
  onChange,
}: Step5MediaSeoProps) {
  const { t } = useI18n();
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  return (
    <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1">
      {/* Upload banner dropzone */}
      <label className="border-2 border-dashed border-[#C9D1B9] dark:border-[#2A3624] rounded-2xl p-6 bg-[#FCFCFA] dark:bg-[#1E261B] hover:bg-[#F4F6ED] dark:hover:bg-[#253220] transition-colors cursor-pointer flex flex-col items-center justify-center text-center space-y-2">
        <div className="w-12 h-12 rounded-full bg-[#E0ECD7] dark:bg-[#253320] text-[#477337] dark:text-[#A3C982] flex items-center justify-center">
          <UploadCloud className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-bold text-[#292907] dark:text-[#F8F7F0]">
            {fileName ? (
              <span className="text-[#477337] dark:text-[#A3C982]">Selected: {fileName}</span>
            ) : (
              <>
                {t("courseCreation.dragDropText")}<span className="text-[#477337] dark:text-[#A3C982] underline">{t("courseCreation.browseFiles")}</span>
              </>
            )}
          </p>
          <p className="text-[11px] text-[#77796E] dark:text-[#9CA3AF] mt-0.5">
            {t("courseCreation.uploadHint")}
          </p>
        </div>
        <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
      </label>

      {/* SEO Title & Keywords */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">{t("courseCreation.seoTitleLabel")}</Label>
          <Input
            value={seoTitle}
            onChange={(e) => onChange("seoTitle", e.target.value)}
            placeholder={t("courseCreation.seoTitlePlaceholder")}
            className="h-10 bg-[#FCFCFA] dark:bg-[#1E261B] border-[#C9D1B9] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] placeholder-[#A1A397] dark:placeholder-[#6B7280] text-xs font-medium focus-visible:ring-[#30402C]"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">{t("courseCreation.seoKeywordsLabel")}</Label>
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
        <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">{t("courseCreation.seoDescLabel")}</Label>
        <Textarea
          rows={3}
          value={seoDescription}
          onChange={(e) => onChange("seoDescription", e.target.value)}
          placeholder={t("courseCreation.seoDescPlaceholder")}
          className="bg-[#FCFCFA] dark:bg-[#1E261B] border-[#C9D1B9] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] placeholder-[#A1A397] dark:placeholder-[#6B7280] text-xs font-medium focus-visible:ring-[#30402C] resize-none"
        />
      </div>
    </div>
  );
}
