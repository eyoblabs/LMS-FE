"use client";

import React from "react";
import { Phone, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface PhoneStepProps {
  phone: string;
  onChangePhone: (val: string) => void;
  onBack: () => void;
  onNext: () => void;
}

export function PhoneStep({ phone, onChangePhone, onBack, onNext }: PhoneStepProps) {
  const isInvalidPhone = Boolean(phone && !/^\+251[79]\d{8}$/.test(phone));

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center space-y-2 mb-8">
        <Phone className="w-12 h-12 mx-auto text-[#d9a441]" />
        <h1 className="text-3xl font-bricolage font-bold text-[#292907]">Add Your Phone Number</h1>
        <p className="font-manrope text-[#575757]">
          We&apos;ll use this to send you important notifications and updates
        </p>
      </div>

      <Card className="p-8 space-y-6 border-[#e9e9e9] bg-white shadow-md">
        <div>
          <label className="block text-sm font-manrope font-medium mb-2 text-[#292907]">
            Phone Number
          </label>
          <input
            type="tel"
            placeholder="+251912345678"
            value={phone}
            onChange={(e) => onChangePhone(e.target.value)}
            className="w-full h-10 px-3 rounded-lg border border-[#babab4] bg-transparent font-manrope text-sm text-[#292907] placeholder:text-[#babab4] outline-none focus:border-[#d9a441] focus:ring-2 focus:ring-[#d9a441]/20"
          />
          {isInvalidPhone ? (
            <p className="mt-1 text-xs text-red-500">
              Enter a valid Ethiopian phone (e.g. +251912345678)
            </p>
          ) : (
            <p className="mt-2 text-xs text-[#7A8272] dark:text-[#9DA694]">
              Optional. If your phone is already associated with another account, you can skip this step.
            </p>
          )}
        </div>
      </Card>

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
          disabled={isInvalidPhone}
          className="flex-1 rounded-[42px] h-12 bg-[#d9a441] text-[#292907] font-manrope font-bold hover:bg-[#d9a441]/90"
        >
          {phone ? "Continue" : "Skip"}
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
