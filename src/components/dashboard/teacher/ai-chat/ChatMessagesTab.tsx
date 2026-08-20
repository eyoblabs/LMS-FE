"use client";

import React, { useState } from "react";
import { useTeacherAiChatStore } from "@/stores/teacher";
import { AiAgentType, AiChatMessage } from "@/lib/api/teacherApi";
import { ChatControlsHeader } from "./ChatControlsHeader";
import { ChatMessageList } from "./ChatMessageList";
import { ChatComposer } from "./ChatComposer";

interface ChatMessagesTabProps {
  agentType: AiAgentType;
  setAgentType: (a: AiAgentType) => void;
  setAudioSrc: (src: string | null) => void;
}

export function ChatMessagesTab({
  agentType,
  setAgentType,
  setAudioSrc,
}: ChatMessagesTabProps) {
  const chat = useTeacherAiChatStore();
  const [draft, setDraft] = useState("");
  const [optimistic, setOptimistic] = useState<AiChatMessage[]>([]);
  const [failedPrompt, setFailedPrompt] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const messages: AiChatMessage[] = chat.activeConversation
    ? [...chat.activeConversation.messages, ...optimistic]
    : optimistic;

  const sendText = async (text: string) => {
    if (!text || chat.isSending) return false;
    setOptimistic((prev) => [
      ...prev,
      { id: `pending-${Date.now()}`, role: "user", content: text, citations: [] },
      { id: `pending-${Date.now() + 1}`, role: "assistant", content: "", citations: [] },
    ]);
    setFailedPrompt(null);
    const ok = await chat.sendMessage(text, agentType);
    if (ok) setOptimistic([]);
    else setFailedPrompt(text);
    return ok;
  };

  const handleSend = async () => {
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    await sendText(text);
  };

  const handleRetry = async () => {
    if (failedPrompt) await sendText(failedPrompt);
  };

  const handleDeleteConversation = async () => {
    const id = chat.activeConversation?.id;
    if (!id) return;
    setConfirmDelete(false);
    setOptimistic([]);
    setFailedPrompt(null);
    const ok = await chat.deleteConversation(id);
    if (!ok) setConfirmDelete(true);
  };

  const handleAudio = async (message: AiChatMessage) => {
    if (message.audioUrl) {
      setAudioSrc(message.audioUrl);
      return;
    }
    const url = await chat.generateAudio(message.id);
    if (url) setAudioSrc(url);
  };

  return (
    <>
      <ChatControlsHeader
        agentType={agentType}
        setAgentType={setAgentType}
        activeConversationId={chat.activeConversation?.id}
        conversations={chat.conversations}
        confirmDelete={confirmDelete}
        onNewChat={() => {
          chat.selectConversation(null);
          setOptimistic([]);
          setFailedPrompt(null);
        }}
        onSelectConversation={(id) => {
          chat.selectConversation(id);
          setOptimistic([]);
          setFailedPrompt(null);
          setConfirmDelete(false);
        }}
        onConfirmDelete={handleDeleteConversation}
        onCancelDelete={() => setConfirmDelete(false)}
        onRequestDelete={() => setConfirmDelete(true)}
      />

      <ChatMessageList
        messages={messages}
        isLoading={chat.isLoading}
        isSending={chat.isSending}
        onRetry={handleRetry}
        onAudio={handleAudio}
      />

      <ChatComposer
        draft={draft}
        isSending={chat.isSending}
        onDraftChange={setDraft}
        onSend={handleSend}
      />
    </>
  );
}
