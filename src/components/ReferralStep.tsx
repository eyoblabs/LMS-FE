"use client";

import React from "react";
import Image from "next/image";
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
  { id: "facebook", label: "Facebook", icon: "/assets/facebook.png" },
  { id: "instagram", label: "Instagram", icon: "/assets/instagram.png" },
  { id: "telegram", label: "Telegram", icon: "/assets/telegram.png" },
  { id: "tiktok", label: "TikTok", icon: "/assets/tiktok.png" },
  { id: "youtube", label: "YouTube", icon: "/assets/youtube.png" },
  { id: "twitter", label: "Twitter / X", icon: "/assets/twitter-x-logo.webp" },
  { id: "friend", label: "Friend / Family", icon: "👥" },
  { id: "church", label: "Church", icon: "⛪" },
  { id: "other", label: "Other", icon: "/assets/other.png" },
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
        <h1 className="text-3xl font-bricolage font-bold text-[#292907] dark:text-[#ece9dd]">How Did You Hear About Us?</h1>
        <p className="font-manrope text-[#575757] dark:text-[#a0a597]">Help us understand where our community is growing</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-lg mx-auto">
        {referralOptions.map(({ id, label, icon }) => (
          <Card
            key={id}
            className={`p-4 cursor-pointer border-2 transition-all duration-300 hover:scale-105 text-center flex flex-col items-center justify-center ${
              referralSource === id
                ? "border-[#d9a441] bg-[#faf8f2] dark:bg-[#252e20]"
                : "border-[#e9e9e9] dark:border-[#2a3624] hover:border-[#d9a441]/50 bg-white dark:bg-[#1e2318]"
            }`}
            onClick={() => onSelectSource(id)}
          >
            <div className="w-8 h-8 mb-2 flex items-center justify-center">
              {icon.startsWith("/") ? (
                <Image
                  src={icon}
                  alt={label}
                  width={28}
                  height={28}
                  className="w-7 h-7 object-contain"
                />
              ) : (
                <span className="text-2xl leading-none">{icon}</span>
              )}
            </div>
            <p className="font-manrope text-sm font-medium text-[#292907] dark:text-[#ece9dd]">{label}</p>
          </Card>
        ))}
      </div>

      <div className="flex gap-4">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1 rounded-[42px] h-12 font-manrope font-bold text-[#292907] dark:text-[#ece9dd] border-[#babab4] dark:border-[#333a2e] hover:bg-[#e9e9e9] dark:hover:bg-[#252e20] bg-transparent"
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
