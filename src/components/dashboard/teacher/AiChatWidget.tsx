"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Sparkles, AlertTriangle } from "lucide-react";
import {
  useTeacherAiChatStore,
  useTeacherAiDocumentsStore,
  useTeacherCoursesStore,
} from "@/stores/teacher";
import { AiAgentType } from "@/types/teacher";
import { useI18n } from "@/i18n";
import { useAiApproved } from "@/hooks/useAiApproved";
import { AiAccessRequestButton } from "./ai/AiAccessRequestButton";
import { AiWidgetHeader } from "./ai-chat/AiWidgetHeader";
import { AiWidgetTabs, WidgetTab } from "./ai-chat/AiWidgetTabs";
import { ChatMessagesTab } from "./ai-chat/ChatMessagesTab";
import { DocumentsTab } from "./ai-chat/DocumentsTab";
import { QuizGeneratorTab } from "./ai-chat/QuizGeneratorTab";

function RobotFace({ className }: { className?: string }) {
  return (
    <Image
      src="/icons/robot-face.svg"
      alt="AI Assistant"
      width={24}
      height={24}
      className={className}
    />
  );
}

export function AiChatWidget() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<WidgetTab>("chat");
  const [agentType, setAgentType] = useState<AiAgentType>("THEOLOGICAL_REASONER");
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const isAiApproved = useAiApproved();

  const chat = useTeacherAiChatStore();
  const docs = useTeacherAiDocumentsStore();
  const courses = useTeacherCoursesStore();
  const windowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    chat.fetchConversations();
    docs.fetchDocuments();
    if (courses.courses.length === 0) courses.fetchCourses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (windowRef.current && !windowRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      {/* Launcher Button */}
      {!open && (
<button
type="button"
data-tour="ai-assistant-launcher"
onClick={() => setOpen(true)}
          aria-label={t("aiChat.openAssistant")}
          className="ai-chat-launcher group fixed bottom-5 right-5 z-50 cursor-pointer"
        >
          <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-linear-to-br from-[#F0C75E] via-[#D9A441] to-[#8C6B22] shadow-lg shadow-[#D9A441]/40 overflow-hidden transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-[#D9A441]/60">
            <span className="ai-btn-shimmer" />
            <RobotFace className="relative w-7 h-7 drop-shadow transition-transform duration-300 group-hover:scale-110" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#30402C] border-2 border-[#F0C75E] flex items-center justify-center">
              <Sparkles className="w-2 h-2 text-[#F0C75E]" />
            </span>
          </span>
        </button>
      )}

      {/* Chat Window */}
      {open && (
        <div
          ref={windowRef}
          className="fixed bottom-5 right-5 z-50 flex flex-col w-100 max-w-[calc(100vw-32px)] h-155 max-h-[calc(100vh-40px)] bg-white dark:bg-[#182015] rounded-2xl shadow-2xl border border-[#E8E6DC] dark:border-[#283522] overflow-hidden animate-fadeIn"
        >
          <AiWidgetHeader onClose={() => setOpen(false)} />
          <AiWidgetTabs tab={tab} onSelectTab={setTab} showAdvanced={isAiApproved} />

          {chat.error && (
            <div className="flex items-center gap-2 bg-[#F8E3E3] dark:bg-[#3D1E1B] border-b border-[#F0C8C0] dark:border-[#522521] text-[#A33A2C] dark:text-[#F87171] px-4 py-2.5 text-[11px] font-bold shrink-0">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{chat.error}</span>
            </div>
          )}

          <div className="flex-1 overflow-hidden flex flex-col min-h-0 bg-white dark:bg-[#182015]">
            {tab === "chat" && (
              <>
                <ChatMessagesTab
                  agentType={agentType}
                  setAgentType={setAgentType}
                  setAudioSrc={setAudioSrc}
                />
                {!isAiApproved && (
                  <div className="shrink-0 px-3 pb-3 border-t border-[#F2F1EA] dark:border-[#283522] bg-[#FAF8F3] dark:bg-[#182015]">
                    <AiAccessRequestButton variant="inline" />
                  </div>
                )}
              </>
            )}
            {tab === "documents" && isAiApproved && <DocumentsTab />}
            {tab === "quiz" && isAiApproved && <QuizGeneratorTab />}
          </div>

          {audioSrc && (
            <div className="p-2.5 bg-[#FAF9F3] dark:bg-[#1C2518] border-t border-[#E8E6DC] dark:border-[#283522] flex items-center gap-2 shrink-0">
              <audio src={audioSrc} controls autoPlay className="w-full h-7" />
            </div>
          )}
        </div>
      )}
    </>
  );
}
