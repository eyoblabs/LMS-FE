"use client";

import Image from "next/image";

export default function BrandSplash({
  className = "min-h-screen",
}: {
  className?: string;
}) {
  return (
    <div
      className={`flex w-full items-center justify-center bg-[#f8f7f0] dark:bg-[#0F1A0D] ${className}`}
    >
      <div className="flex flex-col items-center">
        {/* ── Animated logo ring ── */}
        <div className="relative h-20 w-20">
          <div className="absolute inset-0 rounded-full border-8 border-dashed border-brand-gold/50 animate-spin" />
          <div className="absolute -inset-2.5 rounded-full border border-brand-gold/25 animate-pulse" />
          <div className="absolute inset-2 flex items-center justify-center overflow-hidden rounded-full border border-brand-gold/40 bg-[#282906] shadow-lg animate-logo-breathe">
            <Image
              src="/assets/logo.png"
              alt="Gubae LMS Logo"
              width={64}
              height={64}
              className="object-cover"
              onError={(e) => {
                (e.target as HTMLElement).style.display = "none";
              }}
            />
          </div>
        </div>

        {/* ── Loading text ── */}
        <p className="mt-6 font-bricolage text-base font-bold tracking-tight text-[#292907] dark:text-[#F8F7F0] animate-fadeIn">
          Loading ...
        </p>

        {/* ── Glass shimmer bars ── */}
        <div className="mt-8 flex flex-col items-center gap-3 w-64">
          <div className="shimmer-strong rounded-lg" style={{ height: "8px", width: "100%" }} />
          <div className="shimmer-medium rounded-lg" style={{ height: "8px", width: "70%" }} />
          <div className="shimmer rounded-lg" style={{ height: "8px", width: "40%" }} />
        </div>
      </div>
    </div>
  );
}

