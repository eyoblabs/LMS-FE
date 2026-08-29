"use client";

import React, { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { QuestionCluster } from "@/stores/teacher/useTeacherAiCopilotStore";

interface LiveQuestionClustersProps {
  clusters: QuestionCluster[];
}

export function LiveQuestionClusters({ clusters }: LiveQuestionClustersProps) {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <div className="space-y-2">
      <span className="text-[10px] font-bold text-[#66705B] uppercase tracking-wider flex items-center gap-1">
        <HelpCircle className="w-3 h-3 text-[#30402C]" /> Student Question Clusters ({clusters.length})
      </span>

      {clusters.length === 0 ? (
        <div className="p-3 bg-white rounded-xl border border-[#E8E6DC] text-center text-xs text-[#77796E]">
          Listening for lecture speech and student questions...
        </div>
      ) : (
        clusters.map((c, i) => {
          const isExp = expanded === i;
          return (
            <div key={i} className="bg-white rounded-xl border border-[#E8E6DC] overflow-hidden shadow-xs">
              <div
                onClick={() => setExpanded(isExp ? null : i)}
                className="p-2.5 flex items-center justify-between cursor-pointer hover:bg-[#FAF8F5] transition-colors"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#30402C] text-white font-bold shrink-0">
                    {c.questionCount}
                  </span>
                  <span className="text-xs font-bold text-[#30402C] truncate">{c.theme}</span>
                </div>
                {isExp ? <ChevronUp className="w-3.5 h-3.5 text-[#77796E]" /> : <ChevronDown className="w-3.5 h-3.5 text-[#77796E]" />}
              </div>

              {isExp && (
                <div className="px-2.5 pb-2.5 pt-1 border-t border-[#F0EFEA] space-y-1.5 bg-[#FCFCFA] text-xs">
                  {c.suggestedTalkingPoints && (
                    <div className="p-2 bg-[#F4F6ED] rounded-lg border border-[#DCE4D0]">
                      <span className="text-[10px] font-bold text-[#30402C] uppercase block mb-0.5">Answer Guide:</span>
                      <p className="text-[#38452E]">{c.suggestedTalkingPoints}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
