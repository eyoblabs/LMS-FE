"use client";

import React from "react";
import Image from "next/image";
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { interestOptions } from "@/data/data";

interface InterestsStepProps {
  role: "student" | "teacher" | "admin" | null;
  interests: string[];
  onToggleInterest: (id: string) => void;
  onBack: () => void;
  onNext: () => void;
}

export function InterestsStep({
  role,
  interests,
  onToggleInterest,
  onBack,
  onNext,
}: InterestsStepProps) {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center space-y-2 mb-8">
        <BookOpen className="w-12 h-12 mx-auto text-[#d9a441]" />
        <h1 className="text-3xl font-bricolage font-bold text-[#292907] dark:text-[#ece9dd]">
          {role === "teacher" ? "What Subjects Will You Teach?" : "What Interests You?"}
        </h1>
        <p className="font-manrope text-[#575757] dark:text-[#a0a597]">
          {role === "teacher" ? "Select at least one subject" : "Select at least one interest"}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {interestOptions.map(({ id, label, icon }) => (
          <Card
            key={id}
            className={`p-4 cursor-pointer border-2 transition-all duration-300 hover:scale-105 ${
              interests.includes(id)
                ? "border-[#d9a441] bg-[#faf8f2] dark:bg-[#252e20]"
                : "border-[#e9e9e9] dark:border-[#2a3624] hover:border-[#d9a441]/50 bg-white dark:bg-[#1e2318]"
            }`}
            onClick={() => onToggleInterest(id)}
          >
            <div className="flex items-center gap-3">
              <Image src={icon} alt={label} width={24} height={24} />
              <div className="flex-1">
                <p className="font-manrope font-medium text-[#292907] dark:text-[#ece9dd]">{label}</p>
              </div>
              {interests.includes(id) && (
                <Image src="/icons/checkmark.svg" alt="Selected" width={20} height={20} />
              )}
            </div>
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
          disabled={interests.length === 0}
          className="flex-1 rounded-[42px] h-12 bg-[#d9a441] text-[#292907] font-manrope font-bold hover:bg-[#d9a441]/90"
        >
          Continue
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
