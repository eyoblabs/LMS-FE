"use client";

import React from "react";

export interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface AdminTourSpotlightProps {
  rect: Rect | null;
  onClose: () => void;
}

export function AdminTourSpotlight({ rect, onClose }: AdminTourSpotlightProps) {
  if (!rect) {
    return (
      <div
        role="presentation"
        onClick={onClose}
        className="fixed inset-0 z-[9999] bg-[#141A10]/75 transition-opacity duration-200"
      />
    );
  }

  const pad = 6;
  const spotLeft = Math.max(0, rect.left - pad);
  const spotTop = Math.max(0, rect.top - pad);
  const spotWidth = typeof window !== "undefined" ? Math.min(window.innerWidth - spotLeft, rect.width + pad * 2) : rect.width + pad * 2;
  const spotHeight = typeof window !== "undefined" ? Math.min(window.innerHeight - spotTop, rect.height + pad * 2) : rect.height + pad * 2;

  return (
    <>
      {/* Clickable transparent backdrop to close tour on outside click */}
      <div
        role="presentation"
        onClick={onClose}
        className="fixed inset-0 z-[9999] pointer-events-auto"
      />
      {/* Spotlight cutout: Box shadow creates the dark mask everywhere EXCEPT inside the cutout (no blur on selected component) */}
      <div
        style={{
          top: `${spotTop}px`,
          left: `${spotLeft}px`,
          width: `${spotWidth}px`,
          height: `${spotHeight}px`,
          boxShadow: "0 0 0 9999px rgba(20, 26, 16, 0.72)",
        }}
        className="fixed z-[10000] pointer-events-none rounded-xl ring-2 ring-[#D9A441] transition-all duration-200 ease-out"
      />
    </>
  );
}
