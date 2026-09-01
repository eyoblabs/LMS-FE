"use client";

import React, { useEffect, useCallback } from "react";
import { MessageSquarePlus, MessageSquare, Wifi, WifiOff, Volume2, VolumeX, Loader2 } from "lucide-react";
import { useTeacherMessagingStore } from "@/stores/teacher";
import { useAuthStore } from "@/stores/authStore";
import { useMessagingSocket, MessagingSocketStatus } from "@/hooks/useMessagingSocket";
import { UploadedAttachment } from "@/types/teacher";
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
    sendMessage: storeSendMessage,
    uploadAttachment,
    markAsRead,
    markMessageRead,
    markMyMessagesRead,
    addIncomingMessage,
    addLocalMessage,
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

  const onWsRead = useCallback((userId: string) => {
    if (!activeConversationId) return;
    if (!user) return;
    // A "read" event from the OTHER participant means they read the messages
    // I sent -> flip MY outgoing messages to the Telegram-style double check.
    const other = conversations.find((c) => c.id === activeConversationId)?.otherParticipant;
    if (other && userId && userId === other.id) {
      markMyMessagesRead(activeConversationId, user.id);
    } else {
      markAsRead(activeConversationId);
      markMessageRead(activeConversationId);
    }
  }, [activeConversationId, conversations, user, markAsRead, markMessageRead, markMyMessagesRead]);

  const { connected, status, sendMessage: wsSend } = useMessagingSocket({
    conversationId: activeConversationId,
    onMessage: onWsMessage,
    onTyping: onWsTyping,
    onPresence: onWsPresence,
    onRead: onWsRead,
  });

  const handleSendMessage = useCallback(async (payload: Record<string, unknown>) => {
    if (!activeConversationId) return false;

    const sender = user
      ? (() => {
          const [fn = "", ...rest] = (user.name ?? "").split(" ");
          return { id: user.id, email: user.email, firstName: fn, lastName: rest.join(" "), role: user.role };
        })()
      : { id: "", email: "", firstName: "", lastName: "", role: "" };
    const localMsg = {
      id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      conversation: activeConversationId,
      sender,
      messageType: (payload.message_type as string) || "text",
      content: (payload.content as string) || "",
      fileUrl: ((payload.render_url as string) || (payload.file_url as string) || ""),
      fileName: (payload.file_name as string) || "",
      fileSize: payload.file_size as number | undefined,
      fileType: (payload.file_type as string) || "",
      voiceDuration: payload.voice_duration as number | undefined,
      isRead: false,
      createdAt: new Date().toISOString(),
    };

    // Optimistically render the sender's own message immediately.
    addLocalMessage(activeConversationId, localMsg);

    if (connected && wsSend) {
      wsSend(payload);
      return true;
    }
    // REST fallback when WS is down.
    return storeSendMessage(activeConversationId, payload);
  }, [connected, wsSend, activeConversationId, storeSendMessage, user, addLocalMessage]);

  const handleUploadFile = useCallback(async (file: File): Promise<UploadedAttachment | null> => {
    return uploadAttachment(file);
  }, [uploadAttachment]);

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

  const otherOnline = !!activeConvo?.otherParticipant && onlineUsers.has(activeConvo.otherParticipant.id);

  const statusContent: Record<MessagingSocketStatus, React.ReactNode> = {
    idle: (
      <>
        <Wifi className="w-3 h-3 text-green-500" /> {t("messaging.ready")}
      </>
    ),
    connecting: (
      <>
        <Loader2 className="w-3 h-3 animate-spin text-[#C9A227]" /> {t("messaging.connecting")}
      </>
    ),
    connected: (
      <>
        <Wifi className="w-3 h-3 text-green-500" /> {t("messaging.connected")}
      </>
    ),
    reconnecting: (
      <>
        <WifiOff className="w-3 h-3 text-[#C9A227]" /> {t("messaging.reconnecting")}
      </>
    ),
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* Header */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            {t("messaging.title")}
            {totalUnread > 0 && (
              <span className="ml-2 inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full bg-[#D9A441] text-white text-xs font-bold">
                {totalUnread}
              </span>
            )}
          </h1>
          <p className="text-xs text-[#77796E] mt-1.5 flex items-center gap-1.5">
            {statusContent[status]}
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
      <div className="bg-white border border-[#E8E6DC] rounded-xl overflow-hidden relative flex md:flex-row flex-col h-[calc(100vh-220px)] min-h-[400px]">
        {/* Conversation list — mobile: full-screen overlay; desktop: fixed sidebar */}
        <div
          className={`bg-[#FAFAF5] border-r border-[#E8E6DC] flex-col ${
            activeConversationId
              ? "hidden w-full h-full md:flex md:w-80 md:shrink-0 md:h-full md:static"
              : "flex w-full h-full absolute inset-0 z-10 md:static md:flex md:w-80 md:shrink-0"
          }`}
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

        {/* Message thread — mobile: full-screen overlay; desktop: fills remaining */}
        <div
          className={`flex flex-col min-w-0 ${
            activeConversationId
              ? "absolute inset-0 z-10 w-full h-full md:static md:flex-1 md:w-auto md:h-full"
              : "hidden md:flex md:flex-1"
          }`}
        >
          {activeConversationId ? (
            <MessageThread
              messages={messages}
              currentUserId={user?.id || ""}
              otherName={otherName}
              isLoading={isLoadingMessages}
              hasMore={hasMoreMessages}
              otherOnline={otherOnline}
              isTyping={isOtherTyping}
              onSend={handleSendMessage}
              onBack={() => setActiveConversation(null)}
              onOpenConversations={() => setActiveConversation(null)}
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
