"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, ChevronLeft, ChevronRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/i18n";
import axiosInstance from "@/lib/axios";

interface EmailStepProps {
  email: string;
  onChangeEmail: (val: string) => void;
  onBack: () => void;
  onNext: () => void;
}

export function EmailStep({ email, onChangeEmail, onBack, onNext }: EmailStepProps) {
  const { t } = useI18n();
  const trimmed = email.trim();
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const showError = Boolean(trimmed && !isValidEmail);
  const [conflictError, setConflictError] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const handleEmailChange = (val: string) => {
    setConflictError(null);
    onChangeEmail(val);
  };

  const handleContinue = async () => {
    if (!isValidEmail || isChecking) return;
    setConflictError(null);
    setIsChecking(true);
    try {
      const res = await axiosInstance.get("/api/auth/check-email", {
        params: { email: trimmed },
      });
      if (res.data?.available === false) {
        setConflictError(
          res.data.message || "This email address is already in use by another account."
        );
        setIsChecking(false);
        return;
      }
      setIsChecking(false);
      onNext();
    } catch {
      // If check fails temporarily, allow proceeding to let server-side validation handle it
      setIsChecking(false);
      onNext();
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center space-y-2 mb-8">
        <div className="w-14 h-14 rounded-2xl bg-[#F4F0E4] dark:bg-[#273322] flex items-center justify-center mx-auto text-[#D9A441] shadow-xs">
          <Mail className="w-7 h-7" />
        </div>
        <h1 className="text-3xl font-bricolage font-bold text-[#292907] dark:text-[#ECE9DD]">
          {t("studentOnboarding.email.title")}
        </h1>
        <p className="font-manrope text-sm text-[#575757] dark:text-[#A0A896] max-w-md mx-auto">
          {t("studentOnboarding.email.subtitle")}
        </p>
      </div>

      <Card className="p-6 sm:p-8 space-y-4 border-[#E8E6DC] dark:border-[#2D3A26] bg-white dark:bg-[#1C2518] shadow-md rounded-2xl">
        <div>
          <label htmlFor="onboarding-email" className="block text-sm font-manrope font-semibold mb-2 text-[#292907] dark:text-[#ECE9DD]">
            {t("studentOnboarding.email.label")} <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              id="onboarding-email"
              type="email"
              autoComplete="email"
              placeholder={t("studentOnboarding.email.placeholder")}
              value={email}
              onChange={(e) => handleEmailChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && isValidEmail) {
                  e.preventDefault();
                  handleContinue();
                }
              }}
              className={`w-full h-11 px-3.5 rounded-xl border bg-transparent font-manrope text-sm text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#babab4] outline-none transition-all ${
                conflictError || showError
                  ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                  : "border-[#babab4] dark:border-[#384732] focus:border-[#d9a441] focus:ring-2 focus:ring-[#d9a441]/20"
              }`}
            />
            {isChecking ? (
              <Loader2 className="w-5 h-5 text-[#d9a441] animate-spin absolute right-3 top-3" />
            ) : isValidEmail && !conflictError ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 absolute right-3 top-3" />
            ) : null}
          </div>

          {showError ? (
            <p className="mt-2 text-xs text-red-500 font-medium">
              {t("studentOnboarding.email.errorInvalid")}
            </p>
          ) : conflictError ? (
            <div className="mt-3 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 space-y-1.5 animate-in fade-in">
              <div className="flex items-start gap-2 text-red-600 dark:text-red-400 text-xs font-semibold">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{conflictError}</span>
              </div>
              <p className="text-xs text-[#575757] dark:text-[#A0A896] pl-6">
                Please enter a different email you own, or{" "}
                <Link
                  href="/login"
                  className="font-bold text-[#d9a441] hover:underline"
                >
                  log in to your existing account
                </Link>
                .
              </p>
            </div>
          ) : (
            <p className="mt-2 text-xs text-[#7A8272] dark:text-[#9DA694] leading-relaxed">
              {t("studentOnboarding.email.privacyNote")}
            </p>
          )}
        </div>
      </Card>

      <div className="flex gap-4">
        <Button
          variant="outline"
          onClick={onBack}
          disabled={isChecking}
          className="flex-1 rounded-[42px] h-12 font-manrope font-bold text-[#292907] dark:text-[#ECE9DD] border-[#babab4] dark:border-[#384732] hover:bg-[#e9e9e9] dark:hover:bg-[#273322] cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          {t("studentOnboarding.common.back")}
        </Button>
        <Button
          onClick={handleContinue}
          disabled={!isValidEmail || isChecking}
          className="flex-1 rounded-[42px] h-12 bg-[#d9a441] text-[#292907] font-manrope font-bold hover:bg-[#d9a441]/90 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-md transition-all"
        >
          {isChecking ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Checking...
            </>
          ) : (
            <>
              {t("studentOnboarding.common.continue")}
              <ChevronRight className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
