"use client";

import React, { useState } from "react";
import { Languages, ScrollText, FileText, BookOpen, Copy, Check } from "lucide-react";
import { ManuscriptAnalysisResult } from "@/stores/teacher/useTeacherAiManuscriptStore";

interface ManuscriptAnalysisTabsProps {
  result: ManuscriptAnalysisResult | null;
  isAnalyzing: boolean;
}

type TabType = "amharic" | "transcription" | "english" | "commentary";

export function ManuscriptAnalysisTabs({ result, isAnalyzing }: ManuscriptAnalysisTabsProps) {
  const [activeTab, setActiveTab] = useState<TabType>("amharic");
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getActiveText = () => {
    if (!result) return "";
    if (activeTab === "transcription") return result.geezTranscription;
    if (activeTab === "amharic") return result.amharicTranslation;
    if (activeTab === "english") return result.englishTranslation;
    return result.andemtaCommentary;
  };

  return (
    <div className="flex flex-col bg-white border border-[#E8E6DC] rounded-2xl overflow-hidden shadow-xs h-full">
      {/* Tab Navigation */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-[#E8E6DC] bg-[#FAF8F5]">
        <div className="flex gap-1">
          {[
            { key: "amharic" as TabType, label: "አማርኛ", icon: Languages },
            { key: "transcription" as TabType, label: "ግዕዝ", icon: ScrollText },
            { key: "english" as TabType, label: "English", icon: FileText },
            { key: "commentary" as TabType, label: "አንድምታ", icon: BookOpen },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 ${
                activeTab === key ? "bg-[#30402C] text-white" : "text-[#556B3A] hover:bg-[#EBEFE6]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {result && (
          <button
            type="button"
            onClick={() => handleCopy(getActiveText())}
            className="p-1.5 text-[#77796E] hover:text-[#30402C] rounded-lg transition-colors cursor-pointer"
            title="Copy Text"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
          </button>
        )}
      </div>

      {/* Tab Content */}
      <div className="flex-1 p-4 overflow-y-auto min-h-[220px]">
        {isAnalyzing ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 text-xs text-[#77796E]">
            Running EOTC OCR character recognition &amp; 90B theological philological analysis...
          </div>
        ) : !result ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 text-xs text-[#A1A397]">
            Upload a Birana photo to view line-by-line Ge&apos;ez, Amharic, English, and Andemta breakdown.
          </div>
        ) : (
          <div className="whitespace-pre-wrap text-xs leading-relaxed text-[#292907] bg-[#FCFCFA] p-3.5 rounded-xl border border-[#E8E6DC]">
            {getActiveText() || "—"}
          </div>
        )}
      </div>
    </div>
  );
}
