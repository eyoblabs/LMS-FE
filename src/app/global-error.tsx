"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Critical Global Error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F2] px-4 py-16 text-center font-sans antialiased text-[#292907]">
        <div className="w-full max-w-md rounded-3xl border border-[#E8E6DC] bg-white p-8 sm:p-10 shadow-xl">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D9A441]/15 text-[#D9A441] border border-[#D9A441]/30">
            <AlertTriangle className="h-8 w-8 text-[#D9A441]" />
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#737669]">
            Critical Error
          </p>

          <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#292907]">
            Application Failed to Load
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-[#737669]">
            A critical application error occurred. Please try reloading the system.
          </p>

          {error.digest && (
            <p className="mt-2 font-mono text-[11px] text-[#a3a393]">
              Digest: {error.digest}
            </p>
          )}

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#292907] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#30402C]"
            >
              <RotateCcw className="h-4 w-4" />
              Reload Application
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
