"use client";

import React, { useEffect, useCallback, useRef } from "react";
import { MessageSquarePlus, MessageSquare, Wifi, WifiOff, Volume2, VolumeX } from "lucide-react";
import { useTeacherMessagingStore } from "@/stores/teacher";
import { useAuthStore } from "@/stores/authStore";
import { useMessagingSocket } from "@/hooks/useMessagingSocket";
import { ConversationList } from "./messaging/ConversationList";
import { MessageThread } from "./messaging/MessageThread";
import { NewConversationDialog } from "./messaging/NewConversationDialog";
import { useI18n } from "@/i18n";

let audioCtx: AudioContext | null = null;

function playNotificationDing() {
  try {
    if (!audioCtx) audioCtx = new AudioContext();
    const ctx = audioCtx;
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(880, now);
    osc1.frequency.setValueAtTime(1175, now + 0.08);
    gain1.gain.setValueAtTime(0.25, now);
    gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
    osc1.connect(gain1).connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.35);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(1320, now + 0.1);
    gain2.gain.setValueAtTime(0, now);
    gain2.gain.setValueAtTime(0.2, now + 0.1);
    gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
    osc2.connect(gain2).connect(ctx.destination);
    osc2.start(now + 0.1);
    osc2.stop(now + 0.4);
  } catch {
    // AudioContext not available
  }
}

export const TeacherMessagingView = () => {
  const { t } = useI18n();
  const [showNewConvo, setShowNewConvo] = React.useState(false);
  const { user } = useAuthStore();
  const typingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const {
    conversations,
    activeConversationId,
    messages,
    typingUsers,
    onlineUsers,
    isLoadingConversations,
    isLoadingMessages,
    hasMoreMessages,
    soundEnabled,
    fetchConversations,
    setActiveConversation,
    fetchMessages,
    loadMoreMessages,
    sendMessage,
    markAsRead,
    addIncomingMessage,
    setTyping,
    setOnline,
    toggleSound,
  } = useTeacherMessagingStore();

  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  useEffect(() => {
    if (activeConversationId) {
      fetchMessages(activeConversationId);
      markAsRead(activeConversationId);
    }
  }, [activeConversationId, fetchMessages, markAsRead]);

  const onWsMessage = useCallback((data: Record<string, unknown>) => {
    const msg = data as unknown as {
      id: string;
      conversation: string;
      sender: { id: string; email?: string; firstName?: string; lastName?: string; role?: string };
      messageType: string;
      content: string;
      fileUrl: string;
      fileName: string;
      fileSize: number;
      fileType: string;
      voiceDuration: number;
      isRead: boolean;
      createdAt: string;
    };
    addIncomingMessage({
      id: msg.id,
      conversation: msg.conversation,
      sender: msg.sender,
      messageType: msg.messageType,
      content: msg.content,
      fileUrl: msg.fileUrl,
      fileName: msg.fileName,
      fileSize: msg.fileSize,
      fileType: msg.fileType,
      voiceDuration: msg.voiceDuration,
      isRead: msg.isRead,
      createdAt: msg.createdAt,
    });
    if (soundEnabled && document.hidden) {
      playNotificationDing();
    }
  }, [addIncomingMessage, soundEnabled]);

  const onWsTyping = useCallback((userId: string, isTyping: boolean) => {
    if (activeConversationId) {
      setTyping(activeConversationId, userId, isTyping);
    }
  }, [activeConversationId, setTyping]);

  const onWsPresence = useCallback((userId: string, online: boolean) => {
    setOnline(userId, online);
  }, [setOnline]);

  const onWsRead = useCallback(() => {
    if (activeConversationId) {
      markAsRead(activeConversationId);
    }
  }, [activeConversationId, markAsRead]);

  const { connected, sendMessage: wsSend, sendTyping } = useMessagingSocket({
    conversationId: activeConversationId,
    onMessage: onWsMessage,
    onTyping: onWsTyping,
    onPresence: onWsPresence,
    onRead: onWsRead,
  });

  const handleSendMessage = useCallback(async (payload: Record<string, unknown>) => {
    if (connected && wsSend) {
      wsSend(payload);
      return true;
    }
    // REST fallback when WS is down
    if (!activeConversationId) return false;
    try {
      const res = await fetch(`/api/teacher/messaging/${activeConversationId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: payload.content,
          message_type: payload.message_type || "text",
          file_url: payload.file_url,
          file_name: payload.file_name,
          file_size: payload.file_size,
          file_type: payload.file_type,
          voice_duration: payload.voice_duration,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        addIncomingMessage(data);
        return true;
      }
    } catch {
      // ignore
    }
    return false;
  }, [connected, wsSend, activeConversationId, addIncomingMessage]);

  const handleUploadFile = useCallback(async (file: File): Promise<string | null> => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/teacher/messaging/upload", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data.url || null;
    } catch {
      return null;
    }
  }, []);

  const activeConvo = conversations.find((c) => c.id === activeConversationId);
  const otherName = activeConvo?.otherParticipant
    ? [activeConvo.otherParticipant.firstName, activeConvo.otherParticipant.lastName]
        .filter(Boolean)
        .join(" ") || activeConvo.otherParticipant.email || t("messaging.fallbackName")
    : "";

  const isOtherTyping = activeConversationId && typingUsers[activeConversationId]
    ? Object.values(typingUsers[activeConversationId]).some(Boolean)
    : false;

  const totalUnread = conversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0);

  return (
    <div className="content p-4 sm:p-6 animate-fadeIn">
      {/* Header */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            {t("messaging.title")}
            {totalUnread > 0 && (
              <span className="ml-2 inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full bg-[#D9A441] text-white text-xs font-bold">
                {totalUnread}
              </span>
            )}
          </h1>
          <p className="text-xs text-[#77796E] mt-1 flex items-center gap-1.5">
            {connected ? (
              <><Wifi className="w-3 h-3 text-green-500" /> {t("messaging.connected")}</>
            ) : (
              <><WifiOff className="w-3 h-3 text-[#A1A397]" /> {t("messaging.reconnecting")}</>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            className="p-2.5 border border-[#E8E6DC] rounded-lg hover:bg-[#FAFAF5] transition-colors cursor-pointer text-[#77796E]"
            title={soundEnabled ? t("messaging.muteNotifications") : t("messaging.unmuteNotifications")}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setShowNewConvo(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white text-xs font-bold rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4" />
            {t("messaging.newConversation")}
          </button>
        </div>
      </section>

      {/* Main layout */}
      <div className="bg-white border border-[#E8E6DC] rounded-xl overflow-hidden relative" style={{ height: "calc(100vh - 220px)", minHeight: "400px" }}>
        {/* Conversation list — mobile: absolute overlay; desktop: fixed sidebar */}
        <div
          className={`border-r border-[#E8E6DC] bg-[#FAFAF5] shrink-0 h-full ${
            activeConversationId
              ? "hidden md:flex md:w-80 md:relative"
              : "flex w-full md:w-80 md:relative absolute inset-0 z-10"
          } flex-col`}
        >
          <ConversationList
            conversations={conversations}
            activeId={activeConversationId}
            onSelect={setActiveConversation}
            isLoading={isLoadingConversations}
            onlineUsers={onlineUsers}
            typingUsers={activeConversationId ? (typingUsers[activeConversationId] ?? {}) as Record<string, boolean> : {}}
          />
        </div>

        {/* Message thread — mobile: absolute overlay; desktop: fills remaining */}
        <div
          className={`flex flex-col min-w-0 h-full ${
            activeConversationId
              ? "flex absolute inset-0 z-10 md:relative"
              : "hidden md:flex"
          }`}
        >
          {activeConversationId ? (
            <MessageThread
              messages={messages}
              currentUserId={user?.id || ""}
              otherName={otherName}
              isLoading={isLoadingMessages}
              hasMore={hasMoreMessages}
              connected={connected}
              isTyping={isOtherTyping}
              onSend={handleSendMessage}
              onBack={() => setActiveConversation(null)}
              onLoadMore={() => loadMoreMessages(activeConversationId)}
              onUploadFile={handleUploadFile}
            />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-[#A1A397]">
              <MessageSquare className="w-12 h-12 mb-3 opacity-30" />
              <p className="text-sm font-bold">{t("messaging.selectConversation")}</p>
              <p className="text-xs mt-1">{t("messaging.orStartNew")}</p>
            </div>
          )}
        </div>
      </div>

      <NewConversationDialog open={showNewConvo} onClose={() => setShowNewConvo(false)} />
    </div>
  );
};
