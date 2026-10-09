"use client";

import React from "react";
import { Phone, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/i18n";

interface PhoneStepProps {
  phone: string;
  onChangePhone: (val: string) => void;
  onBack: () => void;
  onNext: () => void;
}

export function PhoneStep({ phone, onChangePhone, onBack, onNext }: PhoneStepProps) {
  const { t } = useI18n();
  const isInvalidPhone = Boolean(phone && !/^\+251[79]\d{8}$/.test(phone));

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center space-y-2 mb-8">
        <Phone className="w-12 h-12 mx-auto text-[#d9a441]" />
        <h1 className="text-3xl font-bricolage font-bold text-[#292907] dark:text-[#ece9dd]">{t("studentOnboarding.phone.title")}</h1>
        <p className="font-manrope text-[#575757] dark:text-[#a0a597]">
          {t("studentOnboarding.phone.subtitle")}
        </p>
      </div>

      <Card className="p-8 space-y-6 border-[#e9e9e9] dark:border-[#2a3624] bg-white dark:bg-[#1e2318] shadow-md">
        <div>
          <label className="block text-sm font-manrope font-medium mb-2 text-[#292907] dark:text-[#ece9dd]">
            {t("studentOnboarding.phone.label")}
          </label>
          <input
            type="tel"
            placeholder={t("studentOnboarding.phone.placeholder")}
            value={phone}
            onChange={(e) => onChangePhone(e.target.value)}
            className="w-full h-10 px-3 rounded-lg border border-[#babab4] dark:border-[#333a2e] bg-transparent font-manrope text-sm text-[#292907] dark:text-[#ece9dd] placeholder:text-[#babab4] dark:placeholder:text-[#666d60] outline-none focus:border-[#d9a441] focus:ring-2 focus:ring-[#d9a441]/20"
          />
          {isInvalidPhone ? (
            <p className="mt-1 text-xs text-red-500">
              {t("studentOnboarding.phone.errorInvalid")}
            </p>
          ) : (
            <p className="mt-2 text-xs text-[#7A8272] dark:text-[#9DA694]">
              {t("studentOnboarding.phone.optionalNote")}
            </p>
          )}
        </div>
      </Card>

      <div className="flex gap-4">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1 rounded-[42px] h-12 font-manrope font-bold text-[#292907] dark:text-[#ece9dd] border-[#babab4] dark:border-[#333a2e] hover:bg-[#e9e9e9] dark:hover:bg-[#252e20] bg-transparent"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          {t("studentOnboarding.common.back")}
        </Button>
        <Button
          onClick={onNext}
          disabled={isInvalidPhone}
          className="flex-1 rounded-[42px] h-12 bg-[#d9a441] text-[#292907] font-manrope font-bold hover:bg-[#d9a441]/90"
        >
          {phone ? t("studentOnboarding.common.continue") : t("studentOnboarding.common.skip")}
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
