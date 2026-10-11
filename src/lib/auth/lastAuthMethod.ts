"use client";

import { useSyncExternalStore } from "react";

export type AuthMethod = "email" | "phone" | "google";

export interface LastAuthRecord {
  method: AuthMethod;
  identifier?: string;
  timestamp: number;
}

const STORAGE_KEY = "gubaye_last_auth";
const CHANGE_EVENT = "gubaye-last-auth-changed";

export function getLastAuth(): LastAuthRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LastAuthRecord>;
    if (parsed && (parsed.method === "email" || parsed.method === "phone" || parsed.method === "google")) {
      return {
        method: parsed.method,
        identifier: typeof parsed.identifier === "string" ? parsed.identifier : undefined,
        timestamp: typeof parsed.timestamp === "number" ? parsed.timestamp : Date.now(),
      };
    }
  } catch {
    // Gracefully ignore corrupt storage
  }
  return null;
}

export function setLastAuth(method: AuthMethod, identifier?: string): void {
  if (typeof window === "undefined") return;
  try {
    const record: LastAuthRecord = {
      method,
      identifier: identifier ? identifier.trim() : undefined,
      timestamp: Date.now(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: record }));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearLastAuth(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: null }));
  } catch {
    // Ignore
  }
}

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  const handleCustom = () => callback();
  window.addEventListener("storage", handleStorage);
  window.addEventListener(CHANGE_EVENT, handleCustom);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CHANGE_EVENT, handleCustom);
  };
}

let cachedSnapshot: LastAuthRecord | null | undefined;
let cachedRaw: string | null = null;

function getSnapshot(): LastAuthRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedSnapshot = getLastAuth();
    }
    return cachedSnapshot ?? null;
  } catch {
    return null;
  }
}

function getServerSnapshot(): LastAuthRecord | null {
  return null;
}

/**
 * Reactive, SSR-safe hook returning the last-used auth record.
 * Never causes hydration mismatch errors.
 */
export function useLastAuth(): {
  record: LastAuthRecord | null;
  method: AuthMethod | null;
  identifier?: string;
  isReady: boolean;
} {
  const record = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return {
    record,
    method: record?.method ?? null,
    identifier: record?.identifier,
    isReady: typeof window !== "undefined",
  };
}
