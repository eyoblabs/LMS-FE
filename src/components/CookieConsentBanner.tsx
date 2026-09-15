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
      <div className="bg-[#292907] text-[#FAF8F2] border border-[#40422A] shadow-2xl rounded-2xl p-5 sm:p-6 backdrop-blur-md">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#D9A441]/20 text-[#D9A441] flex items-center justify-center shrink-0">
              <Cookie className="w-4 h-4" />
            </div>
            <h3 className="font-bricolage text-base font-bold text-white">
              Cookie & Privacy Notice
            </h3>
          </div>
          <button
            type="button"
            onClick={handleEssentialOnly}
            aria-label="Dismiss cookie notice with essential cookies only"
            className="text-[#A4A496] hover:text-white transition-colors p-1 rounded-md focus-visible:ring-2 focus-visible:ring-[#D9A441] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="font-manrope text-xs sm:text-[13px] text-[#C6C5B8] leading-relaxed mb-4">
          We use strictly necessary cookies for secure authentication and session safety. We do not
          use third-party ad tracking. Learn more in our{" "}
          <Link
            href="/cookies"
            className="text-[#D9A441] underline font-semibold hover:text-[#e4b55b] focus-visible:ring-1 focus-visible:ring-[#D9A441]"
          >
            Cookies Policy
          </Link>{" "}
          and{" "}
          <Link
            href="/privacy"
            className="text-[#D9A441] underline font-semibold hover:text-[#e4b55b] focus-visible:ring-1 focus-visible:ring-[#D9A441]"
          >
            Privacy Policy
          </Link>.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-2.5">
          <Button
            type="button"
            onClick={handleAcceptAll}
            className="w-full sm:flex-1 h-9 rounded-xl bg-[#D9A441] hover:bg-[#c99535] text-[#292907] font-bold text-xs tracking-wide cursor-pointer focus-visible:ring-2 focus-visible:ring-white"
          >
            Accept All
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleEssentialOnly}
            className="w-full sm:flex-1 h-9 rounded-xl border-[#555745] bg-transparent hover:bg-white/10 text-white text-xs font-semibold cursor-pointer focus-visible:ring-2 focus-visible:ring-[#D9A441]"
          >
            <ShieldCheck className="w-3.5 h-3.5 mr-1" />
            Essential Only
          </Button>
        </div>
      </div>
    </aside>
  );
}
