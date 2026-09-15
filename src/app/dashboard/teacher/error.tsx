"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RotateCcw, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TeacherDashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Teacher Dashboard Error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center p-6 text-center">
      <div className="w-full max-w-lg rounded-3xl border border-[#E8E6DC] bg-white p-8 sm:p-10 shadow-lg">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600 border border-red-200">
          <AlertCircle className="h-7 w-7 text-red-600" />
        </div>

        <p className="font-manrope text-xs font-bold uppercase tracking-wider text-[#737669]">
          Teacher Portal
        </p>

        <h2 className="mt-2 font-bricolage text-2xl font-bold tracking-tight text-[#292907]">
          Failed to load dashboard content
        </h2>

        <p className="mt-3 font-manrope text-sm leading-relaxed text-[#737669]">
          We encountered an issue communicating with the course management service.
          {error.message && !error.message.includes("digest") && (
            <span className="block mt-1 font-mono text-xs text-red-700 bg-red-50 p-2 rounded-lg border border-red-100">
              {error.message}
            </span>
          )}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row justify-center">
          <Button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#292907] px-6 py-2.5 font-manrope text-sm font-semibold text-white transition hover:bg-[#30402C]"
          >
            <RotateCcw className="h-4 w-4" />
            Retry
          </Button>

          <Link
            href="/dashboard/teacher"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E8E6DC] bg-white px-6 py-2.5 font-manrope text-sm font-semibold text-[#292907] transition hover:bg-[#F5F4EE]"
          >
            <LayoutDashboard className="h-4 w-4" />
            Teacher Overview
          </Link>
        </div>
      </div>
    </div>
  );
}
