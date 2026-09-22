"use client";

import React from "react";
import { useI18n } from "@/i18n";

interface TeacherAvailabilityTabProps {
  weeklyAvailability: string[];
}

export function TeacherAvailabilityTab({
  weeklyAvailability,
}: TeacherAvailabilityTabProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-3">
      <h4 className="text-xs font-bold text-[#292907] dark:text-[#F3F5EE]">
        {t("settings.teachingHours") || "Teaching Hours & Slots"}
      </h4>
      <p className="text-xs text-[#77796E] dark:text-[#8D9685] leading-relaxed">
        Active on: {weeklyAvailability.join(", ") || "None selected"}
      </p>
    </div>
  );
}
