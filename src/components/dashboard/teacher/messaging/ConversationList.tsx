"use client";

import React from "react";
import { Search } from "lucide-react";
import { MessagingConversation } from "@/types/teacher";
import { useI18n, TranslationKey } from "@/i18n";
import { TeacherConversationListSkeleton } from "../TeacherDashboardSkeleton";

interface ConversationListProps {
  conversations: MessagingConversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  isLoading: boolean;
  onlineUsers: Set<string>;
  typingUsers: Record<string, boolean>;
}

const getInitials = (p: MessagingConversation["otherParticipant"]) => {
  if (!p) return "?";
  const first = p.firstName?.[0] || "";
  const last = p.lastName?.[0] || "";
  return (first + last).toUpperCase() || p.email?.[0]?.toUpperCase() || "?";
};

const formatTime = (iso: string | undefined, t: (key: TranslationKey, vars?: Record<string, string | number>) => string) => {
  if (!iso) return "";
  const d = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffDays = Math.floor(diffMs / 86400000);
  if (diffDays === 0) return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  if (diffDays === 1) return t("messaging.yesterday");
  if (diffDays < 7) return d.toLocaleDateString([], { weekday: "short" });
  return d.toLocaleDateString([], { month: "short", day: "numeric" });
};

const lastMessagePreview = (
  msg: MessagingConversation["lastMessage"],
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string
) => {
  if (!msg) return t("messaging.noMessagesYet");
  if (msg.messageType === "voice") return t("messaging.voicePreview");
  if (msg.messageType === "photo") return t("messaging.photoPreview");
  if (msg.messageType === "file") return t("messaging.filePreview", { name: msg.fileName || t("messaging.fileFallback") });
  return msg.content || t("messaging.noMessagesYet");
};

export const ConversationList = ({
  conversations,
  activeId,
  onSelect,
  isLoading,
  onlineUsers,
  typingUsers,
}: ConversationListProps) => {
  const { t } = useI18n();
  const [search, setSearch] = React.useState("");

  const filtered = conversations.filter((c) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    const p = c.otherParticipant;
    if (!p) return false;
    return (
      p.firstName?.toLowerCase().includes(q) ||
      p.lastName?.toLowerCase().includes(q) ||
      p.email?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex flex-col h-full">
      {/* Search */}
      <div className="p-3 border-b border-[#E8E6DC]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A1A397]" />
          <input
            type="text"
            placeholder={t("messaging.searchConversations")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-[#E8E6DC] rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
          />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {isLoading && conversations.length === 0 && (
          <TeacherConversationListSkeleton />
        )}

        {!isLoading && filtered.length === 0 && (
          <div className="py-12 text-center text-xs text-[#77796E]">
            {search ? t("messaging.noConversationsFound") : t("messaging.noConversationsYet")}
          </div>
        )}

        {filtered.map((conv) => {
          const p = conv.otherParticipant;
          const isActive = conv.id === activeId;
          const isOnline = p ? onlineUsers.has(p.id) : false;
          const isTyping = p ? typingUsers[p.id] : false;

          return (
            <button
              key={conv.id}
              type="button"
              onClick={() => onSelect(conv.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#F0F3E8] border-r-2 border-r-[#30402C]"
                  : "hover:bg-[#FAFAF5] border-r-2 border-r-transparent"
              }`}
            >
              {/* Avatar with online dot */}
              <div className="relative shrink-0">
                <div className="w-10 h-10 rounded-full bg-[#30402C] flex items-center justify-center text-white text-xs font-bold">
                  {p?.profilePicture ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={p.profilePicture} alt="" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    getInitials(p)
                  )}
                </div>
                {isOnline && (
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-500 border-2 border-white" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#292907] truncate">
                    {p ? [p.firstName, p.lastName].filter(Boolean).join(" ") || p.email : t("messaging.fallbackName")}
                  </span>
                  <span className="text-[10px] text-[#A1A397] shrink-0">
                    {formatTime(conv.lastMessage?.createdAt || conv.updatedAt, t)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-0.5">
                  <span className={`text-xs truncate ${isTyping ? "text-[#5F8744] italic" : "text-[#77796E]"}`}>
                    {isTyping ? t("messaging.typing") : lastMessagePreview(conv.lastMessage, t)}
                  </span>
                  {conv.unreadCount > 0 && (
                    <span className="shrink-0 min-w-5 h-5 flex items-center justify-center rounded-full bg-[#D9A441] text-white text-[10px] font-bold px-1.5">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
                {p?.role && (
                  <span className="text-[10px] text-[#A1A397] capitalize">{p.role}</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
