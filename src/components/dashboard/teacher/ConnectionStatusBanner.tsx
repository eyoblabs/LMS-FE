"use client";

import React, { useEffect, useRef } from "react";
import { WifiOff } from "lucide-react";
import { toast } from "sonner";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";

/**
 * Production-style connectivity indicator: a non-blocking banner while the
 * user is offline, and a confirmation toast the moment they're back.
 */
export function ConnectionStatusBanner() {
  const isOnline = useOnlineStatus();
  const wasOffline = useRef(false);

  useEffect(() => {
    if (!isOnline) {
      wasOffline.current = true;
    } else if (wasOffline.current) {
      wasOffline.current = false;
      toast.success("Back online", {
        description: "Your connection is restored.",
      });
    }
  }, [isOnline]);

  if (isOnline) return null;

  return (
    <div
      role="alert"
      className="fixed top-0 left-0 right-0 z-[60] bg-[#7A2E1E] text-white text-xs font-semibold flex items-center justify-center gap-2 py-1.5 px-4 shadow-md animate-fadeIn"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>You&apos;re offline — some features may not work until your connection returns.</span>
    </div>
  );
}
