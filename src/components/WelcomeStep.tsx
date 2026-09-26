"use client";

import React from "react";
import Image from "next/image";
import { BookOpen, GraduationCap, Compass, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface WelcomeStepProps {
  userName?: string;
  onStart: () => void;
}

export function WelcomeStep({ userName, onStart }: WelcomeStepProps) {
  const displayName = userName ? userName.trim().split(" ")[0] : "";

  const highlights = [
    {
      icon: BookOpen,
      title: "Sacred Texts & Ge'ez",
      desc: "Authentic Orthodox Tewahedo theology, liturgy, manuscript studies, and ancient languages.",
    },
    {
      icon: GraduationCap,
      title: "Accredited Faculty",
      desc: "Learn directly from ordained clergy, master scholars, and verified spiritual educators.",
    },
    {
      icon: Compass,
      title: "Self-Paced Learning",
      desc: "Track daily study targets, join live virtual classrooms, and earn validated certificates.",
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAE6DC] dark:bg-[#2A3624] text-[#292907] dark:text-[#ECE9DD] text-xs font-semibold">
          <Image
            src="/icons/icons8-sparkling-stars.gif"
            alt="Welcome"
            width={18}
            height={18}
            unoptimized
            className="object-contain"
          />
          <span>Welcome to Gubaye / እንኳን ደህና መጡ</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bricolage font-bold text-[#292907] dark:text-[#ECE9DD]">
          {displayName ? `Welcome, ${displayName}!` : "Welcome to Gubaye Platform"}
        </h1>

        <p className="text-base sm:text-lg font-manrope text-[#575757] dark:text-[#A0A896] max-w-lg mx-auto">
          We&apos;re honored to have you. Let&apos;s personalize your learning experience in a few quick steps.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
        {highlights.map(({ icon: Icon, title, desc }) => (
          <Card
            key={title}
            className="p-5 bg-white dark:bg-[#1E261A] border-[#E8E6DC] dark:border-[#2D3A26] rounded-2xl shadow-xs space-y-2 hover:shadow-md transition-shadow"
          >
            <div className="w-10 h-10 rounded-xl bg-[#F4F1E6] dark:bg-[#273322] flex items-center justify-center text-[#30402C] dark:text-[#A9DEA5]">
              <Icon className="w-5 h-5" />
            </div>
            <h3 className="font-bricolage font-bold text-sm text-[#292907] dark:text-[#ECE9DD]">
              {title}
            </h3>
            <p className="font-manrope text-xs text-[#7A8272] dark:text-[#9DA694] leading-relaxed">
              {desc}
            </p>
          </Card>
        ))}
      </div>

      <div className="max-w-md mx-auto pt-2">
        <Button
          onClick={onStart}
          className="w-full rounded-[42px] bg-[#30402C] hover:bg-[#3D5238] text-white font-manrope font-semibold h-13 text-base flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all hover:scale-[1.01]"
        >
          <span>Get Started</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
