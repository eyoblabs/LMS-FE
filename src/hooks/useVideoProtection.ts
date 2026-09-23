"use client";

import { useEffect } from "react";

/** Best-effort content protection: blocks the browser shortcuts that let a
 *  student save/print the page or media. (OS-level screen recording cannot
 *  be blocked by a web page.) */
export function useVideoProtection(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const ctrl = e.ctrlKey || e.metaKey;
      if (!ctrl) return;
      const k = e.key.toLowerCase();
      const blockedPlain = k === "s" || k === "p" || k === "u" || k === "c" || k === "d";
      const blockedShift = (k === "i" || k === "j" || k === "c") && e.shiftKey;
      if (blockedPlain || blockedShift) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [enabled]);
}

/** Context-menu / drag guards for the player wrapper. */
export const blockContentActions = {
  onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  onDragStart: (e: React.DragEvent) => e.preventDefault(),
};
