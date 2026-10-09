"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";

interface CourseErrorStateProps {
  error: string;
  onRetry: () => void;
}

export function CourseErrorState({ error, onRetry }: CourseErrorStateProps) {
  const { t } = useI18n();
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#d9a441]/30 bg-[#fbf9f2] p-12 text-center">
      <AlertCircle className="mb-4 h-12 w-12 text-[#d9a441]" />
      <h3 className="mb-2 font-bricolage text-2xl font-bold text-[#292907]">
        {t("landing.courseError.title")}
      </h3>
      <p className="mb-6 max-w-md font-sans text-[#575757]">
        {error}
      </p>
      <Button
        onClick={onRetry}
        className="flex items-center gap-2 rounded-[40px] bg-[#292907] px-6 py-3 font-sans text-sm font-semibold text-white hover:bg-[#3d3e0b]"
      >
        <RefreshCw className="h-4 w-4" />
        {t("landing.courseError.retry")}
      </Button>
    </div>
  );
}
