"use client";

import React, { useEffect } from "react";
import { useAdminSettingsStore } from "@/stores/admin/useAdminSettingsStore";
import { BrandingSettings } from "@/types/admin/settings";

export function applyBrandingStyles(branding?: Partial<BrandingSettings> | null) {
  if (typeof document === "undefined" || !branding) return;

  const primary = branding.primaryColor || "#30402C";
  const gold = branding.goldAccentColor || "#D9A441";
  const bg = branding.backgroundColor || "#F8F7F0";

  let styleTag = document.getElementById("dynamic-branding-style") as HTMLStyleElement | null;
  if (!styleTag) {
    styleTag = document.createElement("style");
    styleTag.id = "dynamic-branding-style";
    document.head.appendChild(styleTag);
  }

  styleTag.textContent = `
    :root {
      --brand-primary: ${primary};
      --brand-gold: ${gold};
      --brand-bg: ${bg};
      --forest-600: ${primary};
      --forest-700: ${primary};
      --color-brand-gold: ${gold};
      --gold-500: ${gold};
      --surface-0: ${bg};
    }
    .bg-\\[\\#30402C\\], .bg-\\[\\#30402c\\], .bg-\\[\\#1B281B\\], .bg-\\[\\#1b281b\\] {
      background-color: var(--brand-primary) !important;
    }
    .text-\\[\\#30402C\\], .text-\\[\\#30402c\\] {
      color: var(--brand-primary) !important;
    }
    .border-\\[\\#30402C\\], .border-\\[\\#30402c\\] {
      border-color: var(--brand-primary) !important;
    }
    .bg-\\[\\#D9A441\\], .bg-\\[\\#d9a441\\] {
      background-color: var(--brand-gold) !important;
    }
    .text-\\[\\#D9A441\\], .text-\\[\\#d9a441\\] {
      color: var(--brand-gold) !important;
    }
    .border-\\[\\#D9A441\\], .border-\\[\\#d9a441\\] {
      border-color: var(--brand-gold) !important;
    }
    html:not(.dark), body:not(.dark) {
      background-color: var(--brand-bg);
    }
  `;

  if (branding.portalTitle && branding.portalTitle.trim()) {
    document.title = branding.portalTitle;
  }
}

export function BrandingProvider({ children }: { children: React.ReactNode }) {
  const { settings, fetchSettings } = useAdminSettingsStore();

  useEffect(() => {
    if (!settings) {
      fetchSettings();
    }
  }, [settings, fetchSettings]);

  useEffect(() => {
    if (settings?.branding) {
      applyBrandingStyles(settings.branding);
    }
  }, [settings?.branding]);

  return <>{children}</>;
}
