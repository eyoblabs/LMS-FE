"use client";

import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/i18n";

interface Step3BasicInfoProps {
  title: string;
  titleAmharic: string;
  shortDescription: string;
  fullDescription: string;
  prerequisites: string;
  targetAudience: string;
  onChange: (key: string, value: string) => void;
}

export function Step3BasicInfo({
  title,
  titleAmharic,
  shortDescription,
  fullDescription,
  prerequisites,
  targetAudience,
  onChange,
}: Step3BasicInfoProps) {
  const { t } = useI18n();
  return (
    <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1">
      {/* Row 1: English & Amharic Title */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">{t("courseCreation.titleEnLabel")}</Label>
          <Input
            value={title}
            onChange={(e) => onChange("title", e.target.value)}
            placeholder="e.g. Foundations of Qene Composition"
            className="h-10 bg-[#FCFCFA] dark:bg-[#1E261B] border-[#C9D1B9] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] placeholder-[#A1A397] dark:placeholder-[#6B7280] text-xs font-medium focus-visible:ring-[#30402C]"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">{t("courseCreation.titleAmLabel")}</Label>
          <Input
            value={titleAmharic}
            onChange={(e) => onChange("titleAmharic", e.target.value)}
            placeholder="ለምሳሌ፦ የቅኔ ጥናት መሠረት"
            className="h-10 bg-[#FCFCFA] dark:bg-[#1E261B] border-[#C9D1B9] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] placeholder-[#A1A397] dark:placeholder-[#6B7280] text-xs font-medium focus-visible:ring-[#30402C]"
          />
        </div>
      </div>

      {/* Short description */}
      <div className="space-y-1.5">
        <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">{t("courseCreation.shortDescLabel")}</Label>
        <Textarea
          rows={2}
          value={shortDescription}
          onChange={(e) => onChange("shortDescription", e.target.value)}
          placeholder="One or two sentences shown on the course card"
          className="bg-[#FCFCFA] dark:bg-[#1E261B] border-[#C9D1B9] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] placeholder-[#A1A397] dark:placeholder-[#6B7280] text-xs font-medium focus-visible:ring-[#30402C] resize-none"
        />
      </div>

      {/* Full description */}
      <div className="space-y-1.5">
        <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">{t("courseCreation.fullDescLabel")}</Label>
        <Textarea
          rows={3}
          value={fullDescription}
          onChange={(e) => onChange("fullDescription", e.target.value)}
          placeholder="Detailed description of what students will learn"
          className="bg-[#FCFCFA] dark:bg-[#1E261B] border-[#C9D1B9] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] placeholder-[#A1A397] dark:placeholder-[#6B7280] text-xs font-medium focus-visible:ring-[#30402C] resize-none"
        />
      </div>

      {/* Prerequisites & Target Audience */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">{t("courseCreation.prerequisitesLabel")}</Label>
          <Input
            value={prerequisites}
            onChange={(e) => onChange("prerequisites", e.target.value)}
            placeholder="e.g. Completion of ዜማ ቤት Level 1"
            className="h-10 bg-[#FCFCFA] dark:bg-[#1E261B] border-[#C9D1B9] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] placeholder-[#A1A397] dark:placeholder-[#6B7280] text-xs font-medium focus-visible:ring-[#30402C]"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E] dark:text-[#C5CEB8]">{t("courseCreation.targetAudienceLabel")}</Label>
          <Input
            value={targetAudience}
            onChange={(e) => onChange("targetAudience", e.target.value)}
            placeholder="e.g. Deacons, choir members, clergy trainees"
            className="h-10 bg-[#FCFCFA] dark:bg-[#1E261B] border-[#C9D1B9] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] placeholder-[#A1A397] dark:placeholder-[#6B7280] text-xs font-medium focus-visible:ring-[#30402C]"
          />
        </div>
      </div>
    </div>
  );
}
