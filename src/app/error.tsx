"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log unexpected client error to monitoring service
    console.error("Root Application Error:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F2] dark:bg-[#12160d] px-4 py-16 text-center">
      <div className="w-full max-w-md rounded-3xl border border-[#E8E6DC] bg-white p-8 sm:p-10 shadow-xl dark:border-[#2a3624] dark:bg-[#1e2318]">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D9A441]/15 text-[#D9A441] border border-[#D9A441]/30">
          <AlertTriangle className="h-8 w-8 text-[#D9A441]" />
        </div>

        <p className="font-manrope text-xs font-bold uppercase tracking-[0.25em] text-[#737669] dark:text-[#a0a597]">
          System Notice
        </p>

        <h1 className="mt-3 font-bricolage text-2xl sm:text-3xl font-bold tracking-tight text-[#292907] dark:text-[#ece9dd]">
          Something went wrong
        </h1>

        <p className="mt-3 font-manrope text-sm leading-relaxed text-[#737669] dark:text-[#c9ccbb]">
          An unexpected error occurred while loading this page. You can try refreshing the page or return to the home page.
        </p>

        {error.digest && (
          <p className="mt-2 font-mono text-[11px] text-[#a3a393]">
            Error Ref: {error.digest}
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row justify-center">
          <Button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#292907] px-6 py-2.5 font-manrope text-sm font-semibold text-white transition hover:bg-[#30402C] dark:bg-[#d9a441] dark:text-[#12160d] dark:hover:bg-[#e5b85e] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Try again
          </Button>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E8E6DC] bg-white px-6 py-2.5 font-manrope text-sm font-semibold text-[#292907] transition hover:bg-[#F5F4EE] dark:border-[#2a3624] dark:bg-[#151c12] dark:text-[#ece9dd] dark:hover:bg-[#1a2216]"
          >
            <Home className="h-4 w-4" />
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
