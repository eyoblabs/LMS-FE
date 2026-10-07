"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const CONSENT_STORAGE_KEY = "gubaye_cookie_consent_v1";

export function CookieConsentBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!stored) {
        // Show after a brief gentle delay for smoother page render
        const timer = setTimeout(() => setIsVisible(true), 1000);
        return () => clearTimeout(timer);
      }
    } catch {
      // LocalStorage access restricted in private mode; fail gracefully
    }
  }, []);

  const handleAcceptAll = () => {
    try {
      localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({ essential: true, functional: true, timestamp: Date.now() })
      );
    } catch {}
    setIsVisible(false);
  };

  const handleEssentialOnly = () => {
    try {
      localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({ essential: true, functional: false, timestamp: Date.now() })
      );
    } catch {}
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie consent notification"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-in fade-in slide-in-from-bottom-5 duration-300"
    >
      <div className="rounded-2xl border border-[#E8E6DC] bg-white/95 p-5 text-[#292907] shadow-2xl backdrop-blur-md transition-colors sm:p-6 dark:border-[#2a3624] dark:bg-[#1a2016]/95 dark:text-[#ece9dd]">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D9A441]/15 text-[#D9A441] dark:bg-[#D9A441]/20">
              <Cookie className="h-4 w-4" />
            </div>
            <h3 className="font-bricolage text-base font-bold text-[#292907] dark:text-white">
              Cookie & Privacy Notice
            </h3>
          </div>
          <button
            type="button"
            onClick={handleEssentialOnly}
            aria-label="Dismiss cookie notice with essential cookies only"
            className="cursor-pointer rounded-md p-1 text-[#7A8272] transition-colors hover:text-[#292907] focus-visible:ring-2 focus-visible:ring-[#D9A441] dark:text-[#A4A496] dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mb-4 font-manrope text-xs leading-relaxed text-[#55574F] sm:text-[13px] dark:text-[#C6C5B8]">
          We use strictly necessary cookies for secure authentication and session safety. We do not
          use third-party ad tracking. Learn more in our{" "}
          <Link
            href="/cookies"
            className="font-semibold text-[#D9A441] underline hover:text-[#b88528] focus-visible:ring-1 focus-visible:ring-[#D9A441] dark:hover:text-[#e4b55b]"
          >
            Cookies Policy
          </Link>{" "}
          and{" "}
          <Link
            href="/privacy"
            className="font-semibold text-[#D9A441] underline hover:text-[#b88528] focus-visible:ring-1 focus-visible:ring-[#D9A441] dark:hover:text-[#e4b55b]"
          >
            Privacy Policy
          </Link>.
        </p>

        <div className="flex flex-col items-center gap-2.5 sm:flex-row">
          <Button
            type="button"
            onClick={handleAcceptAll}
            className="h-9 w-full cursor-pointer rounded-xl bg-[#D9A441] text-xs font-bold tracking-wide text-[#292907] shadow-xs transition-colors hover:bg-[#c99535] focus-visible:ring-2 focus-visible:ring-[#292907] sm:flex-1"
          >
            Accept All
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleEssentialOnly}
            className="h-9 w-full cursor-pointer rounded-xl border border-[#d1d5db] bg-white text-xs font-semibold text-[#292907] transition-colors hover:bg-[#faf8f2] focus-visible:ring-2 focus-visible:ring-[#D9A441] sm:flex-1 dark:border-[#555745] dark:bg-transparent dark:text-white dark:hover:bg-white/10"
          >
            <ShieldCheck className="mr-1 h-3.5 w-3.5" />
            Essential Only
          </Button>
        </div>
      </div>
    </aside>
  );
}
