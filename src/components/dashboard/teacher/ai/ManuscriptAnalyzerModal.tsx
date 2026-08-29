"use client";

import React, { useState } from "react";
import { X, ScrollText, FileCheck2, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { useTeacherAiManuscriptStore } from "@/stores/teacher";
import { ManuscriptUploader } from "./manuscript/ManuscriptUploader";
import { ManuscriptAnalysisTabs } from "./manuscript/ManuscriptAnalysisTabs";

interface ManuscriptAnalyzerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyToLesson?: (content: { geez: string; amharic: string; english: string; commentary: string }) => void;
}

export function ManuscriptAnalyzerModal({ isOpen, onClose, onApplyToLesson }: ManuscriptAnalyzerModalProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const { isAnalyzing, result, analyzeManuscript, clearResult } = useTeacherAiManuscriptStore();

  if (!isOpen) return null;

  const handleApply = () => {
    if (!result) return;
    onApplyToLesson?.({
      geez: result.geezTranscription,
      amharic: result.amharicTranslation,
      english: result.englishTranslation,
      commentary: result.andemtaCommentary,
    });
    toast.success("Applied manuscript text to lesson editor!");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] border border-[#E8E6DC] w-full max-w-4xl max-h-[85vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E8E6DC] bg-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#30402C]/10 text-[#30402C] flex items-center justify-center">
              <ScrollText className="w-4 h-4 text-[#30402C]" />
            </div>
            <div>
              <h2 className="text-xs font-bold text-[#30402C]">Ancient Manuscript &amp; Birana Visual Analyzer</h2>
              <p className="text-[10px] text-[#77796E]">Scan handwritten Ge&apos;ez parchment with EOTC OCR + 90B AI</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 text-[#77796E] hover:text-[#30402C] rounded-lg cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Two-Column Body */}
        <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5">
            <ManuscriptUploader
              selectedFile={selectedFile}
              previewUrl={previewUrl}
              isAnalyzing={isAnalyzing}
              result={result}
              onFileSelect={(file) => {
                setSelectedFile(file);
                setPreviewUrl(URL.createObjectURL(file));
              }}
              onClearFile={() => {
                setSelectedFile(null);
                setPreviewUrl(null);
                clearResult();
              }}
              onAnalyze={() => selectedFile && analyzeManuscript(selectedFile)}
            />
          </div>

          <div className="lg:col-span-7">
            <ManuscriptAnalysisTabs result={result} isAnalyzing={isAnalyzing} />
          </div>
        </div>

        {/* Footer */}
        {result && onApplyToLesson && (
          <div className="p-3 bg-[#FAF8F5] border-t border-[#E8E6DC] flex items-center justify-end gap-2">
            <button type="button" onClick={onClose} className="px-3 py-1.5 text-xs text-[#77796E] cursor-pointer">Close</button>
            <button
              type="button"
              onClick={handleApply}
              className="px-4 py-2 bg-[#30402C] hover:bg-[#40572D] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <FileCheck2 className="w-3.5 h-3.5 text-[#D9A441]" />
              Insert into Lesson Editor
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
