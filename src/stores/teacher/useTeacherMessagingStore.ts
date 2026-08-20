import { create } from 'zustand';
import {
  teacherApi,
  MessagingConversation,
  MessagingMessage,
  MessagingContact,
} from '@/lib/api/teacherApi';

interface TeacherMessagingState {
  conversations: MessagingConversation[];
  activeConversationId: string | null;
  messages: MessagingMessage[];
  contacts: MessagingContact[];
  typingUsers: Record<string, Record<string, boolean>>;  // conversationId -> { userId: isTyping }
  onlineUsers: Set<string>;
  isLoadingConversations: boolean;
  isLoadingMessages: boolean;
  isLoadingContacts: boolean;
  hasMoreMessages: boolean;
  totalMessages: number;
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
  setTyping: (conversationId: string, userId: string, isTyping: boolean) => void;
  setOnline: (userId: string, online: boolean) => void;
  markMessageRead: (conversationId: string) => void;
  toggleSound: () => void;
}

export const useTeacherMessagingStore = create<TeacherMessagingState>((set, get) => ({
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
  error: null,
  soundEnabled: true,

  fetchConversations: async () => {
    set({ isLoadingConversations: true, error: null });
    try {
      const data = await teacherApi.getConversations();
      set({ conversations: Array.isArray(data) ? data : [], isLoadingConversations: false });
    } catch (err: unknown) {
      set({ error: err instanceof Error ? err.message : 'Failed to fetch conversations', isLoadingConversations: false });
    }
  },

  setActiveConversation: (id) => {
    set({ activeConversationId: id, messages: [], hasMoreMessages: false });
  },

  fetchMessages: async (conversationId, append = false) => {
    set({ isLoadingMessages: !append });
    try {
      const offset = append ? get().messages.length : 0;
      const data: unknown = await teacherApi.getMessages(conversationId, 50, offset);
      const res = data as Record<string, unknown>;
      if (res && typeof res === 'object' && 'messages' in res) {
        const messages = (res.messages ?? []) as MessagingMessage[];
        const total = (res.total ?? 0) as number;
        const hasMore = (res.hasMore ?? false) as boolean;
        set((state) => ({
          messages: append ? [...messages, ...state.messages] : messages,
          totalMessages: total,
          hasMoreMessages: hasMore,
          isLoadingMessages: false,
        }));
      } else {
        set({ messages: Array.isArray(data) ? (data as MessagingMessage[]) : [], isLoadingMessages: false });
      }
    } catch (err: unknown) {
      set({ error: err instanceof Error ? err.message : 'Failed to fetch messages', isLoadingMessages: false });
    }
  },

  loadMoreMessages: async (conversationId) => {
    const { messages, hasMoreMessages } = get();
    if (!hasMoreMessages) return;
    set({ isLoadingMessages: true });
    try {
      const data: unknown = await teacherApi.getMessages(conversationId, 50, messages.length);
      const res = data as Record<string, unknown>;
      if (res && typeof res === 'object' && 'messages' in res) {
        const newMessages = (res.messages ?? []) as MessagingMessage[];
        const hasMore = (res.hasMore ?? false) as boolean;
        const total = (res.total ?? 0) as number;
        set((state) => ({
          messages: [...state.messages, ...newMessages],
          hasMoreMessages: hasMore,
          totalMessages: total,
          isLoadingMessages: false,
        }));
      }
    } catch {
      set({ isLoadingMessages: false });
    }
  },

  sendMessage: async (conversationId, payload) => {
    try {
      const msg = await teacherApi.sendMessage(conversationId, JSON.stringify(payload));
      // Optimistic: the WS will broadcast the real message
      return true;
    } catch (err: unknown) {
      set({ error: err instanceof Error ? err.message : 'Failed to send message' });
      return false;
    }
  },

  createConversation: async (participantIds) => {
    try {
      const conv = await teacherApi.createConversation(participantIds);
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
      set({ error: err instanceof Error ? err.message : 'Failed to create conversation' });
      return null;
    }
  },

  fetchContacts: async () => {
    set({ isLoadingContacts: true });
    try {
      const data = await teacherApi.getContacts();
      set({ contacts: Array.isArray(data) ? data : [], isLoadingContacts: false });
    } catch (err: unknown) {
      set({ error: err instanceof Error ? err.message : 'Failed to fetch contacts', isLoadingContacts: false });
    }
  },

  markAsRead: async (conversationId) => {
    try {
      await teacherApi.markAsRead(conversationId);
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
      // Add to messages if in active conversation
      const isActive = state.activeConversationId === msg.conversation;
      const newMessages = isActive ? [...state.messages, msg] : state.messages;

      // Update conversation list
      const conversations = state.conversations.map((c) => {
        if (c.id === msg.conversation) {
          return {
            ...c,
            lastMessage: {
              id: msg.id,
              content: msg.content || '',
              messageType: msg.messageType || 'text',
              senderId: msg.sender?.id || '',
              createdAt: msg.createdAt,
              fileName: msg.fileName,
            },
            unreadCount: isActive ? 0 : (c.unreadCount || 0) + 1,
          };
        }
        return c;
      });

      return { messages: newMessages, conversations };
    });
  },

  setTyping: (conversationId, userId, isTyping) => {
    set((state) => {
      const existing: Record<string, boolean> = state.typingUsers[conversationId] || {};
      return {
        typingUsers: {
          ...state.typingUsers,
          [conversationId]: {
            ...existing,
            [userId]: isTyping,
          },
        },
      };
    });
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

  toggleSound: () => {
    set((state) => ({ soundEnabled: !state.soundEnabled }));
  },
}));
