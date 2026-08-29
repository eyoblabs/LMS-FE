"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, AlertTriangle } from "lucide-react";
import axiosInstance from "@/lib/axios";

import { cn } from "@/lib/utils";

interface PdfViewerProps {
  url: string;
  className?: string;
}

export function PdfViewer({ url, className }: PdfViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let isMounted = true;

    async function loadPdf() {
      try {
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

        const res = await axiosInstance.get(url, { responseType: "blob" });
        const blob = new Blob([res.data], { type: "application/pdf" });
        const arrayBuffer = await blob.arrayBuffer();

        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        if (!isMounted) return;
        const container = containerRef.current;
        if (!container) return;

        container.innerHTML = "";

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 1.5 });

          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          canvas.style.width = "100%";
          canvas.style.height = "auto";
          canvas.style.display = "block";
          canvas.style.marginBottom = "8px";
          canvas.style.borderRadius = "8px";

          const ctx = canvas.getContext("2d");
          if (!ctx) continue;

          await page.render({ canvas, canvasContext: ctx, viewport }).promise;
          if (isMounted) container.appendChild(canvas);
        }

        if (isMounted) {
          setLoading(false);
        }
      } catch (err) {
        console.error("PDF render error:", err);
        if (isMounted) {
          setError("Failed to load PDF. Try downloading or opening directly.");
          setLoading(false);
        }
      }
    }

    loadPdf();

    return () => {
      isMounted = false;
    };
  }, [url]);

  if (error) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-[#77796E] dark:text-[#C5C4B8]">
        <AlertTriangle className="w-8 h-8 text-[#A33A2C]" />
        <p className="text-sm font-bold">{error}</p>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="text-xs text-[#30402C] dark:text-[#D9A441] underline hover:opacity-80"
        >
          Open PDF directly
        </a>
      </div>
    );
  }

  return (
    <div className="relative w-full">
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#292907] dark:text-[#C5C4B8] z-10 bg-[#FAF9F3]/90 dark:bg-[#1C1D17]/80 backdrop-blur-sm rounded-xl py-16">
          <Loader2 className="w-8 h-8 animate-spin text-[#30402C] dark:text-[#D9A441]" />
          <p className="text-sm font-bold text-[#292907] dark:text-[#FAF9F3]">Rendering certificate PDF...</p>
        </div>
      )}
      <div
        ref={containerRef}
        className={cn(className, loading && "min-h-[400px]")}
      />
    </div>
  );
}
