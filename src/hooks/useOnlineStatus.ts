"use client";

import { useEffect, useState } from "react";

/**
 * Tracks real browser connectivity (`navigator.onLine` + online/offline
 * events). Starts optimistic-true so SSR markup never shows a false
 * "offline" state.
 */
export function useOnlineStatus(): boolean {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const update = () => setIsOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  return isOnline;
}
