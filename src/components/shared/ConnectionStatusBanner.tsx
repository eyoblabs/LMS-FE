"use client";

import React, { useEffect, useRef } from "react";
import { WifiOff } from "lucide-react";
import { toast } from "sonner";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { useI18n } from "@/i18n";

/**
 * Shared connectivity indicator across Admin, Teacher, and Gemgami portals:
 * displays a non-blocking alert banner while offline and a toast when reconnected.
 */
export function ConnectionStatusBanner() {
  const { t } = useI18n();
  const isOnline = useOnlineStatus();
  const wasOffline = useRef(false);

  useEffect(() => {
    if (!isOnline) {
      wasOffline.current = true;
    } else if (wasOffline.current) {
      wasOffline.current = false;
      toast.success(t("common.backOnline"), {
        description: t("common.connectionRestored"),
      });
    }
  }, [isOnline, t]);

  if (isOnline) return null;

  return (
    <div
      role="alert"
      className="fixed top-0 left-0 right-0 z-[60] bg-[#7A2E1E] text-white text-xs font-semibold flex items-center justify-center gap-2 py-1.5 px-4 shadow-md animate-fadeIn"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{t("common.offlineMessage")}</span>
    </div>
  );
}
