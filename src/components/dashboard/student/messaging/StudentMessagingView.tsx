"use client";

import React, { useState } from "react";
import { MessageSquarePlus, MessageSquare, Volume2, VolumeX } from "lucide-react";
import { useI18n } from "@/i18n";
import { ConversationList } from "@/components/dashboard/teacher/messaging/ConversationList";
import { MessageThread } from "@/components/dashboard/teacher/messaging/MessageThread";
import { NewConversationDialog } from "@/components/dashboard/teacher/messaging/NewConversationDialog";
import { useStudentMessaging } from "./useStudentMessaging";

export function StudentMessagingView() {
  const { t } = useI18n();
  const [showNewConvo, setShowNewConvo] = useState(false);

  const {
    conversations, activeConversationId, messages, typingUsers, onlineUsers,
    isLoadingConversations, isLoadingMessages, hasMoreMessages, soundEnabled,
    setActiveConversation, loadMoreMessages, handleSendMessage, handleUploadFile,
    toggleSound, user,
  } = useStudentMessaging();

  const activeConvo = conversations.find((c) => c.id === activeConversationId);
  const otherName = activeConvo?.otherParticipant
    ? [activeConvo.otherParticipant.firstName, activeConvo.otherParticipant.lastName].filter(Boolean).join(" ") ||
      activeConvo.otherParticipant.email || t("messaging.fallbackName")
    : "";

  const isOtherTyping = Boolean(activeConversationId && typingUsers[activeConversationId] &&
    Object.values(typingUsers[activeConversationId]).some(Boolean));
  const totalUnread = conversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0);
  const otherOnline = Boolean(activeConvo?.otherParticipant && onlineUsers.has(activeConvo.otherParticipant.id));

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* Header */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] dark:text-[#ECF0E7] tracking-tight">
            {t("messaging.title")}
            {totalUnread > 0 && (
              <span className="ml-2 inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full bg-[#D9A441] text-white text-xs font-bold">
                {totalUnread}
              </span>
            )}
          </h1>
          <p className="text-xs text-[#77796E] dark:text-[#A8AB9D] mt-1.5">
            {t("messaging.subtitle")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            className="p-2.5 border border-[#E8E6DC] dark:border-[#2C3425] rounded-lg hover:bg-[#FAFAF5] dark:hover:bg-[#20271B] transition-colors cursor-pointer text-[#77796E] dark:text-[#A8AB9D]"
            title={soundEnabled ? t("messaging.muteNotifications") : t("messaging.unmuteNotifications")}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setShowNewConvo(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white text-xs font-bold rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer shadow-xs"
          >
            <MessageSquarePlus className="w-4 h-4" />
            {t("messaging.newConversation")}
          </button>
        </div>
      </section>

      {/* Main chat box */}
      <div className="bg-white dark:bg-[#1C2218] border border-[#E8E6DC] dark:border-[#2C3425] rounded-xl overflow-hidden relative flex md:flex-row flex-col h-[calc(100vh-220px)] min-h-[460px] shadow-2xs">
        {/* Conversation list */}
        <div className={`bg-[#FAFAF5] dark:bg-[#181D14] border-r border-[#E8E6DC] dark:border-[#2C3425] flex-col ${
          activeConversationId
            ? "hidden w-full h-full md:flex md:w-80 md:shrink-0 md:h-full md:static"
            : "flex w-full h-full absolute inset-0 z-10 md:static md:flex md:w-80 md:shrink-0"
        }`}>
          <ConversationList
            conversations={conversations}
            activeId={activeConversationId}
            onSelect={setActiveConversation}
            isLoading={isLoadingConversations}
            onlineUsers={onlineUsers}
            typingUsers={activeConversationId ? (typingUsers[activeConversationId] ?? {}) as Record<string, boolean> : {}}
          />
        </div>

        {/* Message thread */}
        <div className={`flex flex-col min-w-0 ${
          activeConversationId
            ? "absolute inset-0 z-10 w-full h-full md:static md:flex-1 md:w-auto md:h-full"
            : "hidden md:flex md:flex-1"
        }`}>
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
            <div className="flex-1 flex flex-col items-center justify-center text-[#A1A397] dark:text-[#6E7365] p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-[#FAFAF5] dark:bg-[#22291E] flex items-center justify-center mb-3">
                <MessageSquare className="w-8 h-8 text-[#A1A397] dark:text-[#6E7365]" />
              </div>
              <p className="text-sm font-bold text-[#292907] dark:text-[#ECF0E7]">{t("messaging.selectConversation")}</p>
              <p className="text-xs text-[#77796E] dark:text-[#9A9E91] mt-1">{t("messaging.orStartNew")}</p>
            </div>
          )}
        </div>
      </div>

      <NewConversationDialog open={showNewConvo} onClose={() => setShowNewConvo(false)} />
    </div>
  );
}
