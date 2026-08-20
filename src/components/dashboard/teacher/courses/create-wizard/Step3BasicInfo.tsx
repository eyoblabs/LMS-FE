"use client";

import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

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
  return (
    <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1">
      {/* Row 1: English & Amharic Title */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E]">Course title (English)</Label>
          <Input
            value={title}
            onChange={(e) => onChange("title", e.target.value)}
            placeholder="e.g. Foundations of Qene Composition"
            className="h-10 bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C]"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E]">Course title (አማርኛ)</Label>
          <Input
            value={titleAmharic}
            onChange={(e) => onChange("titleAmharic", e.target.value)}
            placeholder="ለምሳሌ፦ የቅኔ ጥናት መሠረት"
            className="h-10 bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C]"
          />
        </div>
      </div>

      {/* Short description */}
      <div className="space-y-1.5">
        <Label className="text-xs font-bold text-[#38452E]">Short description</Label>
        <Textarea
          rows={2}
          value={shortDescription}
          onChange={(e) => onChange("shortDescription", e.target.value)}
          placeholder="One or two sentences shown on the course card"
          className="bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C] resize-none"
        />
      </div>

      {/* Full description */}
      <div className="space-y-1.5">
        <Label className="text-xs font-bold text-[#38452E]">Full description</Label>
        <Textarea
          rows={3}
          value={fullDescription}
          onChange={(e) => onChange("fullDescription", e.target.value)}
          placeholder="Detailed description of what students will learn"
          className="bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C] resize-none"
        />
      </div>

      {/* Prerequisites & Target Audience */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E]">Prerequisites</Label>
          <Input
            value={prerequisites}
            onChange={(e) => onChange("prerequisites", e.target.value)}
            placeholder="e.g. Completion of ዜማ ቤት Level 1"
            className="h-10 bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C]"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E]">Target audience</Label>
          <Input
            value={targetAudience}
            onChange={(e) => onChange("targetAudience", e.target.value)}
            placeholder="e.g. Deacons, choir members, clergy trainees"
            className="h-10 bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C]"
          />
        </div>
      </div>
    </div>
  );
}
