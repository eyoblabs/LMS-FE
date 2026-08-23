"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Loader2, AlertTriangle } from "lucide-react";
import axiosInstance from "@/lib/axios";

interface PdfViewerProps {
  url: string;
  className?: string;
}

export function PdfViewer({ url, className }: PdfViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const renderedRef = useRef(false);

  const renderPdf = useCallback(async () => {
    if (renderedRef.current) return;
    renderedRef.current = true;

    try {
      const pdfjsLib = await import("pdfjs-dist");
      pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

      const res = await axiosInstance.get(url, { responseType: "blob" });
      const blob = new Blob([res.data], { type: "application/pdf" });
      const arrayBuffer = await blob.arrayBuffer();

      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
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
        container.appendChild(canvas);
      }

      setLoading(false);
    } catch (err) {
      console.error("PDF render error:", err);
      setError("Failed to load PDF. Try downloading or opening directly.");
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    renderedRef.current = false;
    setLoading(true);
    setError(null);
    renderPdf();
  }, [renderPdf]);

  if (error) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-[#C5C4B8]">
        <AlertTriangle className="w-8 h-8 text-[#F0C8C0]" />
        <p className="text-sm font-bold">{error}</p>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="text-xs text-[#D9A441] underline hover:text-[#F0C75E]"
        >
          Open PDF directly
        </a>
      </div>
    );
  }

  return (
    <div className="relative w-full">
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#C5C4B8] z-10 bg-[#1C1D17]/80 backdrop-blur-sm rounded-xl py-16">
          <Loader2 className="w-8 h-8 animate-spin text-[#D9A441]" />
          <p className="text-sm font-bold">Rendering certificate PDF...</p>
        </div>
      )}
      <div
        ref={containerRef}
        className={className}
        style={{ minHeight: loading ? "400px" : undefined }}
      />
    </div>
  );
}
