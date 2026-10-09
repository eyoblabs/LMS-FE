"use client";

import { CheckCircle2, Clock, Lock, Sparkles } from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "@/stores/authStore";
import { useI18n } from "@/i18n";

interface AiAccessRequestButtonProps {
  variant?: "banner" | "inline";
  hintKey?: "aiChat.accessLockedHint" | "aiChat.accessLockedCourseHint";
}

export function AiAccessRequestButton({
  variant = "inline",
  hintKey = "aiChat.accessLockedHint",
}: AiAccessRequestButtonProps) {
  const { t } = useI18n();
  const { user, requestAiAccess } = useAuthStore();
  const [requesting, setRequesting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!user) return null;
  if (user.isAiApproved) {
    return (
      <div className="flex items-center gap-2.5 text-xs text-[#3E5C38]">
        <CheckCircle2 className="w-4 h-4 text-[#556B3A] shrink-0" />
        <span className="font-semibold">{t("aiChat.aiAccessOpen")}</span>
      </div>
    );
  }

  const requested = Boolean(user.aiAccessRequestedAt);

  const handleRequest = async () => {
    setError(null);
    setRequesting(true);
    try {
      await requestAiAccess();
    } catch {
      setError(t("aiChat.requestFailed"));
    } finally {
      setRequesting(false);
    }
  };

  if (variant === "banner") {
    return (
      <div className="rounded-2xl border border-[#E8E0C8] dark:border-[#283522] bg-[#FAF6EA] dark:bg-[#1C2518] p-4 space-y-3">
        <div className="flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-[#D9A441] shrink-0 mt-0.5" />
          <div className="text-xs text-[#6B6A5D] dark:text-[#C4C9BD] leading-relaxed">
            <span className="font-bold text-[#292907] dark:text-[#ECE9DD] block mb-0.5">
              {requested ? t("aiChat.aiAccessRequested") : t("aiChat.accessLockedTitle")}
            </span>
            {t(hintKey)}
          </div>
        </div>
        {requested ? (
          <div className="flex items-center gap-2 text-[11px] font-semibold text-[#8A6D1F] dark:text-[#E2C068]">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            {t("aiChat.aiAccessRequestedNote")}
          </div>
        ) : (
          <button
            type="button"
            onClick={handleRequest}
            disabled={requesting}
            className="px-4 py-2 bg-[#30402C] dark:bg-[#3D5237] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] dark:hover:bg-[#4C6645] transition-colors cursor-pointer disabled:opacity-60 shadow-xs"
          >
            {requesting ? t("aiChat.requestingAiAccess") : t("aiChat.requestAiAccess")}
          </button>
        )}
        {error && <p className="text-[11px] font-semibold text-[#A33A2C] dark:text-[#E57373]">{error}</p>}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-dashed border-[#C9D1B9] dark:border-[#384732] bg-[#FAF8F3] dark:bg-[#1C2518] p-4 space-y-3">
      <div className="flex items-start gap-2.5">
        <Lock className="w-4 h-4 text-[#D9A441] shrink-0 mt-0.5" />
        <span className="text-xs text-[#77796E] dark:text-[#C4C9BD] leading-relaxed">{t(hintKey)}</span>
      </div>
      {requested ? (
        <div className="flex items-center gap-2 text-[11px] font-semibold text-[#8A6D1F] dark:text-[#E2C068]">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          {t("aiChat.aiAccessRequestedNote")}
        </div>
      ) : (
        <button
          type="button"
          onClick={handleRequest}
          disabled={requesting}
          className="px-4 py-2 bg-[#30402C] dark:bg-[#3D5237] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] dark:hover:bg-[#4C6645] transition-colors cursor-pointer disabled:opacity-60 shadow-xs"
        >
          {requesting ? t("aiChat.requestingAiAccess") : t("aiChat.requestAiAccess")}
        </button>
      )}
      {error && <p className="text-[11px] font-semibold text-[#A33A2C] dark:text-[#E57373]">{error}</p>}
    </div>
  );
}