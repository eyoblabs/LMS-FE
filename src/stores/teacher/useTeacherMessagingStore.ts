import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError } from '@/lib/notify';
import {
  MessagingConversation,
  MessagingMessage,
  MessagingContact,
  UploadedAttachment,
} from '@/types/teacher';
import { playNotificationDing, unlockAudio } from '@/lib/sound';

interface TeacherMessagingState {
  conversations: MessagingConversation[];
  activeConversationId: string | null;
  messages: MessagingMessage[];
  contacts: MessagingContact[];
  typingUsers: Record<string, Record<string, boolean>>;
  onlineUsers: Set<string>;
  isLoadingConversations: boolean;
  isLoadingMessages: boolean;
  isLoadingContacts: boolean;
  hasMoreMessages: boolean;
  totalMessages: number;
  messagesLoadedNewest: number;
  error: string | null;
  soundEnabled: boolean;

  fetchConversations: () => Promise<void>;
  setActiveConversation: (id: string | null) => void;
  fetchMessages: (conversationId: string, append?: boolean) => Promise<void>;
  loadMoreMessages: (conversationId: string) => Promise<void>;
  sendMessage: (conversationId: string, payload: Record<string, unknown>) => Promise<boolean>;
  createConversation: (participantIds: string[]) => Promise<MessagingConversation | null>;
  fetchContacts: () => Promise<void>;
  markAsRead: (conversationId: string) => Promise<void>;
  addIncomingMessage: (msg: MessagingMessage) => void;
  addLocalMessage: (conversationId: string, msg: MessagingMessage) => void;
  realtimeUnread: (conversationId: string, unreadCount: number, payload?: { content?: string; messageType?: string; createdAt?: string }) => void;
  markMyMessagesRead: (conversationId: string, myUserId: string) => void;
  setTyping: (conversationId: string, userId: string, isTyping: boolean) => void;
  setOnline: (userId: string, online: boolean) => void;
  markMessageRead: (conversationId: string) => void;
  uploadAttachment: (file: File) => Promise<UploadedAttachment | null>;
  toggleSound: () => void;
}

export const useTeacherMessagingStore = create<TeacherMessagingState>()(
  devtools((set, get) => ({
    conversations: [],
    activeConversationId: null,
    messages: [],
    contacts: [],
    typingUsers: {},
    onlineUsers: new Set<string>(),
    isLoadingConversations: false,
    isLoadingMessages: false,
    isLoadingContacts: false,
    hasMoreMessages: false,
    totalMessages: 0,
    messagesLoadedNewest: 0,
    error: null,
    soundEnabled: true,

    fetchConversations: async () => {
      set({ isLoadingConversations: true, error: null });
      try {
        const res = await axiosInstance.get<MessagingConversation[]>('/api/teacher/messaging/conversations');
        set({ conversations: Array.isArray(res.data) ? res.data : [], isLoadingConversations: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch conversations';
        set({ error: message, isLoadingConversations: false });
      }
    },

    setActiveConversation: (id) => {
      set({ activeConversationId: id, messages: [], hasMoreMessages: false, messagesLoadedNewest: 0 });
    },

    fetchMessages: async (conversationId, append = false) => {
      set({ isLoadingMessages: !append });
      try {
        const offset = 0;
        const res = await axiosInstance.get(
          `/api/teacher/messaging/conversations/${conversationId}/messages`,
          { params: { limit: 50, offset } }
        );
        const data = res.data as Record<string, unknown>;
        if (data && typeof data === 'object' && 'messages' in data) {
          const raw = (data.messages ?? []) as MessagingMessage[];
          const total = (data.total ?? 0) as number;
          // API returns newest-first; reverse so the newest renders at the bottom
          // (oldest at top), matching how messages append in real time.
          const messages = [...raw].slice().reverse();
          const hasMore = (data.hasMore ?? false) as boolean;
          set((state) => ({
            messages: append ? [...messages, ...state.messages] : messages,
            totalMessages: total,
            hasMoreMessages: hasMore,
            messagesLoadedNewest: messages.length,
            isLoadingMessages: false,
          }));
        } else {
          set({ messages: Array.isArray(data) ? [...data].reverse() : [], isLoadingMessages: false, messagesLoadedNewest: 0 });
        }
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch messages';
        set({ error: message, isLoadingMessages: false });
      }
    },

    loadMoreMessages: async (conversationId) => {
      const { hasMoreMessages, messagesLoadedNewest } = get();
      if (!hasMoreMessages) return;
      set({ isLoadingMessages: true });
      try {
        const res = await axiosInstance.get(
          `/api/teacher/messaging/conversations/${conversationId}/messages`,
          { params: { limit: 50, offset: messagesLoadedNewest } }
        );
        const data = res.data as Record<string, unknown>;
        if (data && typeof data === 'object' && 'messages' in data) {
          const raw = (data.messages ?? []) as MessagingMessage[];
          const newMessages = [...raw].slice().reverse();
          const hasMore = (data.hasMore ?? false) as boolean;
          const total = (data.total ?? 0) as number;
          set((state) => ({
            messages: [...newMessages, ...state.messages],
            hasMoreMessages: hasMore,
            totalMessages: total,
            messagesLoadedNewest: state.messagesLoadedNewest + newMessages.length,
            isLoadingMessages: false,
          }));
        }
      } catch {
        set({ isLoadingMessages: false });
      }
    },

    sendMessage: async (conversationId, payload) => {
      try {
        await axiosInstance.post(
          `/api/teacher/messaging/conversations/${conversationId}/messages`,
          payload
        );
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to send message' });
        notifyError(err, 'Message failed to send. Please check your connection and try again.');
        return false;
      }
    },

    createConversation: async (participantIds) => {
      try {
        const res = await axiosInstance.post<MessagingConversation>(
          '/api/teacher/messaging/conversations',
          { participant_ids: participantIds }
        );
        const conv = res.data;
        if (conv) {
          set((state) => {
            const exists = state.conversations.find((c) => c.id === conv.id);
            if (exists) return { activeConversationId: conv.id };
            return {
              conversations: [conv, ...state.conversations],
              activeConversationId: conv.id,
            };
          });
        }
        return conv;
      } catch (err: unknown) {
        set({ error: 'Failed to create conversation' });
        notifyError(err, "Couldn't start the conversation. Please try again.");
        return null;
      }
    },

    fetchContacts: async () => {
      set({ isLoadingContacts: true });
      try {
        const res = await axiosInstance.get<MessagingContact[]>('/api/teacher/messaging/contacts');
        set({ contacts: Array.isArray(res.data) ? res.data : [], isLoadingContacts: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch contacts';
        set({ error: message, isLoadingContacts: false });
      }
    },

    markAsRead: async (conversationId) => {
      try {
        await axiosInstance.post(`/api/teacher/messaging/conversations/${conversationId}/read`);
        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === conversationId ? { ...c, unreadCount: 0 } : c
          ),
        }));
      } catch {
        // silent
      }
    },

    addIncomingMessage: (msg) => {
      set((state) => {
        const isCurrent = state.activeConversationId === msg.conversation;
        let messages = state.messages;

        if (isCurrent) {
          // 1. Skip if this message is already present in state
          if (state.messages.some((m) => m.id === msg.id)) {
            return {};
          }

          // 2. Reconcile matching optimistic local message from the sender
          const localIndex = state.messages.findIndex(
            (m) =>
              m.id.startsWith('local-') &&
              m.sender?.id === msg.sender?.id &&
              m.messageType === msg.messageType &&
              (m.content === msg.content || (m.fileName && m.fileName === msg.fileName))
          );

          if (localIndex !== -1) {
            messages = [...state.messages];
            messages[localIndex] = msg;
          } else {
            messages = [...state.messages, msg];
          }
        }

        const hasConversation = state.conversations.some((c) => c.id === msg.conversation);
        if (!hasConversation) {
          void get().fetchConversations();
        }

        const conversations = state.conversations.map((c) => {
          if (c.id !== msg.conversation) return c;
          return {
            ...c,
            lastMessage: {
              id: msg.id,
              content: msg.content,
              messageType: msg.messageType,
              senderId: msg.sender.id,
              createdAt: msg.createdAt,
              fileName: msg.fileName,
            },
            unreadCount: isCurrent ? c.unreadCount : c.unreadCount + 1,
            updatedAt: msg.createdAt,
          };
        });
        return { messages, conversations };
      });
    },

    realtimeUnread: (conversationId, unreadCount, payload) => {
      const currentList = get().conversations;
      const target = currentList.find((c) => c.id === conversationId);
      if (!target) {
        void get().fetchConversations();
        return;
      }
      set((state) => {
        const isCurrent = state.activeConversationId === conversationId;
        const count = isCurrent ? 0 : unreadCount;
        const target = state.conversations.find((c) => c.id === conversationId);
        if (!target) return {};
        const updated = {
          ...target,
          unreadCount: count,
          ...(payload?.content !== undefined
            ? {
                lastMessage: {
                  id: target.lastMessage?.id || "",
                  content: payload.content,
                  messageType: payload.messageType || target.lastMessage?.messageType || "text",
                  senderId: "",
                  createdAt: payload.createdAt || target.updatedAt,
                  fileName: target.lastMessage?.fileName,
                },
              }
            : {}),
        };
        // Move the conversation to the top so the newest unread is visible.
        const conversations = [
          updated,
          ...state.conversations.filter((c) => c.id !== conversationId),
        ];
        return { conversations };
      });
    },

    addLocalMessage: (conversationId, msg) => {
      set((state) => {
        if (state.activeConversationId !== conversationId) return {};
        const exists = state.messages.some((m) => m.id === msg.id);
        const messages = exists ? state.messages : [...state.messages, msg];
        return {
          messages,
          conversations: state.conversations.map((c) => {
            if (c.id !== conversationId) return c;
            return {
              ...c,
              lastMessage: {
                id: msg.id,
                content: msg.content,
                messageType: msg.messageType,
                senderId: msg.sender.id,
                createdAt: msg.createdAt,
                fileName: msg.fileName,
              },
              updatedAt: msg.createdAt,
            };
          }),
        };
      });
    },

    setTyping: (conversationId, userId, isTyping) => {
      set((state) => ({
        typingUsers: {
          ...state.typingUsers,
          [conversationId]: {
            ...(state.typingUsers[conversationId] ?? {}),
            [userId]: isTyping,
          },
        },
      }));
    },

    setOnline: (userId, online) => {
      set((state) => {
        const next = new Set(state.onlineUsers);
        if (online) next.add(userId);
        else next.delete(userId);
        return { onlineUsers: next };
      });
    },

    markMessageRead: (conversationId) => {
      set((state) => ({
        messages: state.messages.map((m) =>
          m.conversation === conversationId ? { ...m, isRead: true } : m
        ),
      }));
    },

    markMyMessagesRead: (conversationId, myUserId) => {
      set((state) => ({
        messages: state.messages.map((m) =>
          m.conversation === conversationId && m.sender?.id === myUserId
            ? { ...m, isRead: true }
            : m
        ),
      }));
    },

    uploadAttachment: async (file: File): Promise<UploadedAttachment | null> => {
      try {
        const formData = new FormData();
        formData.append('file', file);
        const res = await axiosInstance.post<{ url: string; previousUrl?: string }>('/api/teacher/messaging/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        if (!res.data?.url) return null;
        return { key: res.data.url, url: res.data.previousUrl || res.data.url };
      } catch {
        return null;
      }
    },

    toggleSound: () => {
      set((state) => {
        const next = !state.soundEnabled;
        if (typeof window !== 'undefined') {
          try {
            localStorage.setItem('messaging_sound_enabled', String(next));
          } catch {
            // ignore
          }
        }
        if (next) {
          unlockAudio();
          playNotificationDing();
        }
        return { soundEnabled: next };
      });
    },
  }))
);
