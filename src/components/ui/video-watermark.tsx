"use client";

const DRIFT_KEYFRAMES = `@keyframes gubaye-wm-drift {
  0%, 100% { transform: translate(-8px, 4px) rotate(-4deg); }
  50% { transform: translate(6px, -4px) rotate(-4deg); }
}`;

/** Semi-transparent, slowly drifting per-student watermark.
 *  Does not prevent recording, but makes leaked recordings traceable. */
export function VideoWatermark({ text }: { text: string }) {
  if (!text) return null;

  return (
    <>
      <style>{DRIFT_KEYFRAMES}</style>
      <span
        className="pointer-events-none select-none absolute bottom-3 left-3 z-30 text-[11px] tracking-wide font-medium text-white/45"
        style={{ animation: "gubaye-wm-drift 14s ease-in-out infinite" }}
      >
        {text}
      </span>
    </>
  );
}