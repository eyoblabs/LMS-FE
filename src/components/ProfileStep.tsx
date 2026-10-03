"use client";

import React from "react";
import { User as UserIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface ProfileStepProps {
  firstName: string;
  lastName: string;
  onChangeFirst: (val: string) => void;
  onChangeLast: (val: string) => void;
  onBack: () => void;
  onNext: () => void;
}

export function ProfileStep({
  firstName,
  lastName,
  onChangeFirst,
  onChangeLast,
  onBack,
  onNext,
}: ProfileStepProps) {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center space-y-2 mb-8">
        <UserIcon className="w-12 h-12 mx-auto text-[#d9a441]" />
        <h1 className="text-3xl font-bricolage font-bold text-[#292907] dark:text-[#ece9dd]">Complete Your Profile</h1>
        <p className="font-manrope text-[#575757] dark:text-[#c9ccbb]">Help us personalize your learning experience</p>
      </div>

      <Card className="p-8 space-y-6 border-[#e9e9e9] bg-white shadow-md dark:border-[#2a3624] dark:bg-[#1e2318]">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-manrope font-medium mb-2 text-[#292907] dark:text-[#ece9dd]">First Name</label>
            <Input
              placeholder="John"
              value={firstName}
              onChange={(e) => onChangeFirst(e.target.value)}
              className="bg-transparent border-[#babab4] text-[#292907] focus-visible:ring-[#d9a441] dark:border-[#2a3624] dark:text-[#ece9dd]"
            />
          </div>
          <div>
            <label className="block text-sm font-manrope font-medium mb-2 text-[#292907] dark:text-[#ece9dd]">Last Name</label>
            <Input
              placeholder="Doe"
              value={lastName}
              onChange={(e) => onChangeLast(e.target.value)}
              className="bg-transparent border-[#babab4] text-[#292907] focus-visible:ring-[#d9a441] dark:border-[#2a3624] dark:text-[#ece9dd]"
            />
          </div>
        </div>
      </Card>

      <div className="flex gap-4">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1 rounded-[42px] h-12 font-manrope font-bold text-[#292907] border-[#babab4] hover:bg-[#e9e9e9] dark:border-[#2a3624] dark:text-[#ece9dd] dark:hover:bg-[#252c1e] cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={!firstName || !lastName}
          className="flex-1 rounded-[42px] h-12 bg-[#d9a441] text-[#292907] font-manrope font-bold hover:bg-[#d9a441]/90 cursor-pointer disabled:opacity-50"
        >
          Continue
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
