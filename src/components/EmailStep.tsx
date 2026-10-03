"use client";

import React from "react";
import { Mail, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface EmailStepProps {
  email: string;
  onChangeEmail: (val: string) => void;
  onBack: () => void;
  onNext: () => void;
}

export function EmailStep({ email, onChangeEmail, onBack, onNext }: EmailStepProps) {
  const trimmed = email.trim();
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const showError = Boolean(trimmed && !isValidEmail);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center space-y-2 mb-8">
        <div className="w-14 h-14 rounded-2xl bg-[#F4F0E4] dark:bg-[#273322] flex items-center justify-center mx-auto text-[#D9A441] shadow-xs">
          <Mail className="w-7 h-7" />
        </div>
        <h1 className="text-3xl font-bricolage font-bold text-[#292907] dark:text-[#ECE9DD]">
          Add Your Email Address
        </h1>
        <p className="font-manrope text-sm text-[#575757] dark:text-[#A0A896] max-w-md mx-auto">
          Required to receive your accredited course completion certificates, payment receipts, and study announcements.
        </p>
      </div>

      <Card className="p-6 sm:p-8 space-y-4 border-[#E8E6DC] dark:border-[#2D3A26] bg-white dark:bg-[#1C2518] shadow-md rounded-2xl">
        <div>
          <label htmlFor="onboarding-email" className="block text-sm font-manrope font-semibold mb-2 text-[#292907] dark:text-[#ECE9DD]">
            Email Address <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              id="onboarding-email"
              type="email"
              autoComplete="email"
              placeholder="e.g. abebe@gmail.com"
              value={email}
              onChange={(e) => onChangeEmail(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-[#babab4] dark:border-[#384732] bg-transparent font-manrope text-sm text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#babab4] outline-none focus:border-[#d9a441] focus:ring-2 focus:ring-[#d9a441]/20 transition-all"
            />
            {isValidEmail && (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 absolute right-3 top-3" />
            )}
          </div>

          {showError ? (
            <p className="mt-2 text-xs text-red-500 font-medium">
              Please enter a valid email address (e.g. name@example.com)
            </p>
          ) : (
            <p className="mt-2 text-xs text-[#7A8272] dark:text-[#9DA694] leading-relaxed">
              We respect your privacy. Your email is only used for your certificates, receipts, and important platform updates.
            </p>
          )}
        </div>
      </Card>

      <div className="flex gap-4">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1 rounded-[42px] h-12 font-manrope font-bold text-[#292907] dark:text-[#ECE9DD] border-[#babab4] dark:border-[#384732] hover:bg-[#e9e9e9] dark:hover:bg-[#273322] cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={!isValidEmail}
          className="flex-1 rounded-[42px] h-12 bg-[#d9a441] text-[#292907] font-manrope font-bold hover:bg-[#d9a441]/90 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-md transition-all"
        >
          Continue
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
