"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ReferralStepProps {
  referralSource: string;
  onSelectSource: (source: string) => void;
  onBack: () => void;
  onNext: () => void;
}

const referralOptions = [
  { id: "facebook", label: "Facebook", icon: "📘" },
  { id: "instagram", label: "Instagram", icon: "📸" },
  { id: "telegram", label: "Telegram", icon: "✈️" },
  { id: "tiktok", label: "TikTok", icon: "🎵" },
  { id: "youtube", label: "YouTube", icon: "▶️" },
  { id: "twitter", label: "Twitter / X", icon: "🐦" },
  { id: "friend", label: "Friend / Family", icon: "👥" },
  { id: "church", label: "Church", icon: "⛪" },
  { id: "other", label: "Other", icon: "🔗" },
];

export function ReferralStep({
  referralSource,
  onSelectSource,
  onBack,
  onNext,
}: ReferralStepProps) {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center space-y-2 mb-8">
        <span className="text-4xl">📢</span>
        <h1 className="text-3xl font-bricolage font-bold text-[#292907]">How Did You Hear About Us?</h1>
        <p className="font-manrope text-[#575757]">Help us understand where our community is growing</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-lg mx-auto">
        {referralOptions.map(({ id, label, icon }) => (
          <Card
            key={id}
            className={`p-4 cursor-pointer border-2 transition-all duration-300 hover:scale-105 bg-white text-center ${
              referralSource === id
                ? "border-[#d9a441] bg-[#faf8f2]"
                : "border-[#e9e9e9] hover:border-[#d9a441]/50"
            }`}
            onClick={() => onSelectSource(id)}
          >
            <span className="text-2xl block mb-1">{icon}</span>
            <p className="font-manrope text-sm font-medium text-[#292907]">{label}</p>
          </Card>
        ))}
      </div>

      <div className="flex gap-4">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1 rounded-[42px] h-12 font-manrope font-bold text-[#292907] border-[#babab4] hover:bg-[#e9e9e9]"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button
          onClick={onNext}
          className="flex-1 rounded-[42px] h-12 bg-[#d9a441] text-[#292907] font-manrope font-bold hover:bg-[#d9a441]/90"
        >
          Continue
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
