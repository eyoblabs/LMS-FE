"use client";

import React, { useSyncExternalStore } from "react";
import { Lightbulb, X } from "lucide-react";
import { useI18n } from "@/i18n";

const STORAGE_KEY = "gubaye-dismissed-guides";
const subscribers = new Set<() => void>();

function readDismissedSet(): Set<string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.map(String)) : new Set();
  } catch {
    return new Set();
  }
}

let cachedRaw: string | null = null;
let cachedSnapshot = "";

function getDismissedSnapshot(): string {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) ?? "[]";
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedSnapshot = raw;
    }
    return cachedSnapshot;
  } catch {
    return "[]";
  }
}

function getServerSnapshot(): string {
  // Default hidden on SSR to avoid hydration mismatch before localStorage check
  return "__SSR__";
}

function subscribe(callback: () => void) {
  subscribers.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    subscribers.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function dismissGuide(guideId: string) {
  try {
    const next = readDismissedSet();
    next.add(guideId);
    const serialized = JSON.stringify(Array.from(next));
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedSnapshot = serialized;
    subscribers.forEach((cb) => cb());
  } catch {
    /* ignore storage failures */
  }
}

interface PortalQuickGuideProps {
  guideId: string;
  title: string;
  body: string;
}

/**
 * Calm, dismissible plain-language orientation banner shown inside consolidated hubs
 * so first-time users understand how tabs work without intrusive spotlight overlays.
 */
export function PortalQuickGuide({ guideId, title, body }: PortalQuickGuideProps) {
  const { t } = useI18n();
  const snapshot = useSyncExternalStore(subscribe, getDismissedSnapshot, getServerSnapshot);

  if (snapshot === "__SSR__") return null;

  let isDismissed = false;
  try {
    const parsed = JSON.parse(snapshot);
    if (Array.isArray(parsed) && parsed.includes(guideId)) {
      isDismissed = true;
    }
  } catch {
    isDismissed = false;
  }

  if (isDismissed) return null;

  return (
    <div
      role="note"
      className="rounded-2xl border border-[#DFDEC8] dark:border-[#34402C] bg-[#FAF9F3] dark:bg-[#1B2418] px-4 py-3 flex items-start justify-between gap-3"
    >
      <div className="flex items-start gap-3 min-w-0">
        <div className="w-8 h-8 rounded-xl bg-[#F5EEDB] dark:bg-[#332B18] text-[#9E731C] dark:text-[#E2B755] flex items-center justify-center shrink-0 mt-0.5">
          <Lightbulb className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">
            {title}
          </p>
          <p className="text-xs text-[#5A6353] dark:text-[#A8AB9D] mt-0.5 leading-relaxed">
            {body}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => dismissGuide(guideId)}
        aria-label={t("quickGuides.dismissLabel")}
        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-white dark:bg-[#242E20] border border-[#E2E0D4] dark:border-[#34402C] text-[#30402C] dark:text-[#ECE9DD] hover:bg-[#EFF2E5] dark:hover:bg-[#2E3B28] transition-colors shrink-0 cursor-pointer"
      >
        <span>{t("quickGuides.dismissLabel")}</span>
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
