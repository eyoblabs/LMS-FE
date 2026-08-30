"use client";

import React, { useEffect, useRef } from "react";
import { Sparkles, X, RefreshCw } from "lucide-react";
import { useChat } from "@livekit/components-react";
import { useTeacherAiCopilotStore } from "@/stores/teacher";
import { LiveScriptureHud } from "./copilot/LiveScriptureHud";
import { LiveQuestionClusters } from "./copilot/LiveQuestionClusters";

interface LiveCoPilotSidebarProps {
  sessionId: string;
  isOpen: boolean;
  onClose: () => void;
  recentTranscript?: string;
  recentQuestions?: string[];
}

export function LiveCoPilotSidebar({
  sessionId,
  isOpen,
  onClose,
  recentTranscript,
  recentQuestions = [],
}: LiveCoPilotSidebarProps) {
  const {
    isAnalyzing,
    error,
    scripturePopups,
    patristicSources,
    questionClusters,
    autoAnalyze,
    toggleAutoAnalyze,
    analyzeStream,
    dismissScripturePopup,
    clearError,
  } = useTeacherAiCopilotStore();

  const [customQuery, setCustomQuery] = React.useState("");

  // Connect to LiveKit live in-room chat
  const { chatMessages } = useChat();
  const prevMsgCountRef = useRef(0);

  const roomMessages = (chatMessages || []).map((m) => m.message);
  const allQuestions = [...recentQuestions, ...roomMessages];

  // Auto analyze on new LiveKit chat message
  useEffect(() => {
    if (!isOpen || !chatMessages || chatMessages.length === 0) return;
    if (chatMessages.length > prevMsgCountRef.current) {
      prevMsgCountRef.current = chatMessages.length;
      const latestMsg = chatMessages[chatMessages.length - 1].message;
      analyzeStream(sessionId, latestMsg, allQuestions);
    }
  }, [isOpen, chatMessages, sessionId, analyzeStream, allQuestions]);

  // Initial load
  useEffect(() => {
    if (!isOpen) return;
    analyzeStream(sessionId, recentTranscript, allQuestions);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, sessionId, recentTranscript]);

  if (!isOpen) return null;

  return (
    <div className="w-80 md:w-96 bg-[#FAF8F5] border-l border-[#E8E6DC] flex flex-col h-full overflow-hidden shadow-xl z-20 animate-in slide-in-from-right duration-200">
      {/* Header */}
      <div className="px-4 py-3 bg-white border-b border-[#E8E6DC] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#30402C] text-white flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#D9A441]" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-[#30402C] flex items-center gap-1.5">
              Live AI Co-Pilot
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </h3>
            <p className="text-[10px] text-[#77796E]">Real-time scripture &amp; Q&amp;A HUD</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => analyzeStream(sessionId, customQuery || recentTranscript, recentQuestions)}
            disabled={isAnalyzing}
            className="p-1 text-[#77796E] hover:text-[#30402C] rounded-lg cursor-pointer"
            title="Refresh Analysis"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? "animate-spin" : ""}`} />
          </button>
          <button type="button" onClick={onClose} className="p-1 text-[#77796E] hover:text-[#30402C] rounded-lg cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick Interactive Prompt Input */}
      <div className="p-3 bg-white border-b border-[#E8E6DC]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (customQuery.trim()) {
              analyzeStream(sessionId, customQuery.trim(), recentQuestions);
            }
          }}
          className="flex items-center gap-1.5"
        >
          <input
            type="text"
            value={customQuery}
            onChange={(e) => setCustomQuery(e.target.value)}
            placeholder="Ask Co-Pilot: 'Quote on Fasting', 'John 1:14'..."
            className="flex-1 px-2.5 py-1.5 bg-[#FAF8F5] border border-[#DCE4D0] rounded-lg text-xs text-[#292907] placeholder:text-[#A1A397] focus:outline-none focus:ring-1 focus:ring-[#30402C]"
          />
          <button
            type="submit"
            disabled={isAnalyzing || !customQuery.trim()}
            className="px-2.5 py-1.5 bg-[#30402C] hover:bg-[#40572D] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer disabled:opacity-50 flex items-center gap-1"
          >
            {isAnalyzing ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3 text-[#D9A441]" />}
          </button>
        </form>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
        {/* Error Banner */}
        {error && (
          <div className="p-2.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start justify-between gap-2">
            <div>
              <span className="font-bold block mb-0.5">⚠️ Co-Pilot Error</span>
              <span>{error}</span>
            </div>
            <button type="button" onClick={clearError} className="text-red-400 hover:text-red-600 shrink-0 cursor-pointer">
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        {/* Loading Indicator */}
        {isAnalyzing && scripturePopups.length === 0 && !error && (
          <div className="text-center py-6">
            <RefreshCw className="w-5 h-5 text-[#30402C] animate-spin mx-auto mb-2" />
            <p className="text-[11px] text-[#77796E]">Analyzing lecture context...</p>
          </div>
        )}

        <LiveScriptureHud popups={scripturePopups} patristic={patristicSources} onDismiss={dismissScripturePopup} />
        <LiveQuestionClusters clusters={questionClusters} />
      </div>

      {/* Footer */}
      <div className="p-2.5 bg-white border-t border-[#E8E6DC] flex items-center justify-between text-xs">
        <span className="text-[11px] text-[#77796E]">Auto-stream analysis</span>
        <button
          type="button"
          onClick={toggleAutoAnalyze}
          className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] cursor-pointer ${
            autoAnalyze ? "bg-[#30402C] text-white" : "bg-[#E8E6DC] text-[#77796E]"
          }`}
        >
          {autoAnalyze ? "Active" : "Paused"}
        </button>
      </div>
    </div>
  );
}
