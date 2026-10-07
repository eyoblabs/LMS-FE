"use client";

import { useEffect, useCallback, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { useTeacherMessagingStore } from "@/stores/teacher";
import { useAuthStore } from "@/stores/authStore";
import { useMessagingSocket } from "@/hooks/useMessagingSocket";
import { UploadedAttachment, MessagingMessage } from "@/types/teacher";
import { playNotificationDing, unlockAudio } from "@/lib/sound";

export function useStudentMessaging() {
  const searchParams = useSearchParams();
  const recipientId = searchParams.get("recipientId");
  const user = useAuthStore((s) => s.user);
  const autoCreatedRef = useRef(false);

  const store = useTeacherMessagingStore();
  const {
    conversations, activeConversationId, messages, typingUsers,
    onlineUsers, isLoadingConversations, isLoadingMessages, hasMoreMessages,
    soundEnabled, fetchConversations, setActiveConversation, fetchMessages,
    loadMoreMessages, sendMessage: storeSendMessage, uploadAttachment,
    markAsRead, markMessageRead, markMyMessagesRead, addIncomingMessage,
    addLocalMessage, setTyping, setOnline, toggleSound, createConversation,
  } = store;

  useEffect(() => {
    const handleUnlock = () => unlockAudio();
    window.addEventListener("click", handleUnlock, { once: true });
    window.addEventListener("keydown", handleUnlock, { once: true });
    return () => {
      window.removeEventListener("click", handleUnlock);
      window.removeEventListener("keydown", handleUnlock);
    };
  }, []);

  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  // Auto-select or create conversation when recipientId query param is present
  useEffect(() => {
    if (!recipientId || isLoadingConversations || autoCreatedRef.current) return;

    const existing = conversations.find((c) => c.otherParticipant?.id === recipientId);
    if (existing) {
      setActiveConversation(existing.id);
      autoCreatedRef.current = true;
    } else {
      autoCreatedRef.current = true;
      createConversation([recipientId]).catch(console.error);
    }
  }, [recipientId, conversations, isLoadingConversations, setActiveConversation, createConversation]);

  useEffect(() => {
    if (activeConversationId) {
      fetchMessages(activeConversationId);
      markAsRead(activeConversationId);
    }
  }, [activeConversationId, fetchMessages, markAsRead]);

  const onWsMessage = useCallback((data: Record<string, unknown>) => {
    const msg = data as unknown as MessagingMessage;
    addIncomingMessage(msg);
    const isFromMe = Boolean(user?.id && msg.sender?.id === user.id);
    if (soundEnabled && !isFromMe) playNotificationDing();
  }, [addIncomingMessage, soundEnabled, user]);

  const onWsTyping = useCallback((userId: string, isTyping: boolean) => {
    if (activeConversationId) setTyping(activeConversationId, userId, isTyping);
  }, [activeConversationId, setTyping]);

  const onWsPresence = useCallback((userId: string, online: boolean) => {
    setOnline(userId, online);
  }, [setOnline]);

  const onWsRead = useCallback((userId: string) => {
    if (!activeConversationId || !user) return;
    const other = conversations.find((c) => c.id === activeConversationId)?.otherParticipant;
    if (other && userId === other.id) {
      markMyMessagesRead(activeConversationId, user.id);
    } else {
      markAsRead(activeConversationId);
      markMessageRead(activeConversationId);
    }
  }, [activeConversationId, conversations, user, markAsRead, markMessageRead, markMyMessagesRead]);

  const { connected, sendMessage: wsSend } = useMessagingSocket({
    conversationId: activeConversationId,
    onMessage: onWsMessage,
    onTyping: onWsTyping,
    onPresence: onWsPresence,
    onRead: onWsRead,
  });

  const handleSendMessage = useCallback(async (payload: Record<string, unknown>) => {
    if (!activeConversationId) return false;
    const [fn = "", ...rest] = (user?.name ?? "").split(" ");
    const sender = { id: user?.id ?? "", email: user?.email, firstName: fn, lastName: rest.join(" "), role: user?.role };

    const localMsg: MessagingMessage = {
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

    addLocalMessage(activeConversationId, localMsg);
    if (connected && wsSend) {
      wsSend(payload);
      return true;
    }
    return storeSendMessage(activeConversationId, payload);
  }, [connected, wsSend, activeConversationId, storeSendMessage, user, addLocalMessage]);

  const handleUploadFile = useCallback(async (file: File): Promise<UploadedAttachment | null> => {
    return uploadAttachment(file);
  }, [uploadAttachment]);

  return {
    conversations, activeConversationId, messages, typingUsers, onlineUsers,
    isLoadingConversations, isLoadingMessages, hasMoreMessages, soundEnabled,
    setActiveConversation, loadMoreMessages, handleSendMessage, handleUploadFile,
    toggleSound, user,
  };
}
