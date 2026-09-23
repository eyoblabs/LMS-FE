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
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs transition-opacity duration-200"
      />
    );
  }

  const pad = 6;
  const top = Math.max(0, rect.top - pad);
  const left = Math.max(0, rect.left - pad);
  const width = rect.width + pad * 2;
  const height = rect.height + pad * 2;

  return (
    <>
      <div
        role="presentation"
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs pointer-events-auto"
      />
      {/* Spotlight cutout using box-shadow */}
      <div
        style={{
          top: `${top}px`,
          left: `${left}px`,
          width: `${width}px`,
          height: `${height}px`,
          boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.6), 0 0 15px rgba(217, 164, 65, 0.5)",
        }}
        className="fixed z-50 pointer-events-none rounded-xl border-2 border-[#D9A441] transition-all duration-300 ease-out"
      />
    </>
  );
}
