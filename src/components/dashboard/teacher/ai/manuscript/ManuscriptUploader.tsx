"use client";

import React, { useRef } from "react";
import { Upload, X, Sparkles, Loader2 } from "lucide-react";
import { ManuscriptAnalysisResult } from "@/stores/teacher/useTeacherAiManuscriptStore";

interface ManuscriptUploaderProps {
  selectedFile: File | null;
  previewUrl: string | null;
  isAnalyzing: boolean;
  result: ManuscriptAnalysisResult | null;
  onFileSelect: (file: File) => void;
  onClearFile: () => void;
  onAnalyze: () => void;
}

export function ManuscriptUploader({
  selectedFile,
  previewUrl,
  isAnalyzing,
  result,
  onFileSelect,
  onClearFile,
  onAnalyze,
}: ManuscriptUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) onFileSelect(file);
  };

  return (
    <div className="flex flex-col gap-4">
      <input
        type="file"
        ref={fileInputRef}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFileSelect(file);
        }}
        accept="image/*"
        className="hidden"
      />

      {!previewUrl ? (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className="min-h-[220px] border-2 border-dashed border-[#D4CEB8] rounded-2xl bg-white hover:bg-[#F9F8F3] hover:border-[#30402C] transition-all flex flex-col items-center justify-center p-6 text-center cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#F4F6ED] group-hover:bg-[#E8EFE0] text-[#30402C] flex items-center justify-center mb-2.5 transition-colors">
            <Upload className="w-6 h-6" />
          </div>
          <h3 className="text-xs font-bold text-[#30402C]">Upload Manuscript / Birana Photo</h3>
          <p className="text-[11px] text-[#77796E] mt-1">Drag &amp; drop or click to browse</p>
        </div>
      ) : (
        <div className="flex flex-col rounded-2xl border border-[#E8E6DC] bg-white overflow-hidden shadow-xs">
          <div className="relative min-h-[200px] max-h-[280px] bg-[#222] flex items-center justify-center overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={previewUrl} alt="Manuscript" className="max-h-full w-auto object-contain" />
            <button
              type="button"
              onClick={onClearFile}
              className="absolute top-2 right-2 p-1 bg-black/60 hover:bg-black/80 text-white rounded-lg backdrop-blur-xs text-xs flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> Remove
            </button>
          </div>
          <div className="p-3 bg-white border-t border-[#E8E6DC] flex items-center justify-between">
            <span className="text-[11px] text-[#77796E] truncate max-w-[140px]">{selectedFile?.name}</span>
            <button
              type="button"
              onClick={onAnalyze}
              disabled={isAnalyzing}
              className="px-3.5 py-1.5 bg-[#30402C] hover:bg-[#40572D] text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" /> Scanning...
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
                  {result ? "Re-Analyze" : "Scan & Analyze"}
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
