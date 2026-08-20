import { create } from 'zustand';
import {
  teacherApi,
  AiConversation,
  AiChatMessage,
  AiAgentType,
} from '@/lib/api/teacherApi';

interface TeacherAiChatState {
  conversations: AiConversation[];
  activeConversation: AiConversation | null;
  isLoading: boolean;
  isSending: boolean;
  error: string | null;
  fetchConversations: () => Promise<void>;
  sendMessage: (message: string, agentType?: AiAgentType) => Promise<boolean>;
  selectConversation: (conversationId: string | null) => void;
  deleteConversation: (conversationId: string) => Promise<boolean>;
  generateAudio: (messageId: string) => Promise<string | null>;
  clearError: () => void;
}

export const useTeacherAiChatStore = create<TeacherAiChatState>((set, get) => ({
  conversations: [],
  activeConversation: null,
  isLoading: false,
  isSending: false,
  error: null,

  fetchConversations: async () => {
    set({ isLoading: true, error: null });
    try {
      const conversations = await teacherApi.getAiChatHistory();
      set({ conversations, isLoading: false });
      const activeId = get().activeConversation?.id;
      if (activeId) {
        const updated = conversations.find((c) => c.id === activeId);
        if (updated) set({ activeConversation: updated });
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch conversations';
      set({ error: message, isLoading: false });
    }
  },

  sendMessage: async (message, agentType) => {
    const conversationId = get().activeConversation?.id ?? null;
    set({ isSending: true, error: null });
    try {
      const reply = await teacherApi.sendAiMessage({ message, conversationId, agentType });
      if (reply.conversation) {
        set((state) => ({
          activeConversation: reply.conversation,
          conversations: state.conversations.some(
            (c) => c.id === reply.conversation!.id
          )
            ? state.conversations.map((c) =>
                c.id === reply.conversation!.id ? reply.conversation! : c
              )
            : [reply.conversation!, ...state.conversations],
          isSending: false,
        }));
      } else {
        set({ isSending: false });
      }
      return true;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to send message';
      set({ error: message, isSending: false });
      return false;
    }
  },

  selectConversation: (conversationId) => {
    if (!conversationId) {
      set({ activeConversation: null });
      return;
    }
    const conversation =
      get().conversations.find((c) => c.id === conversationId) || null;
    set({ activeConversation: conversation });
  },

  deleteConversation: async (conversationId) => {
    try {
      await teacherApi.deleteAiConversation(conversationId);
      set((state) => ({
        conversations: state.conversations.filter((c) => c.id !== conversationId),
        activeConversation:
          state.activeConversation?.id === conversationId
            ? null
            : state.activeConversation,
      }));
      return true;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to delete conversation';
      set({ error: message });
      return false;
    }
  },

  generateAudio: async (messageId) => {
    try {
      const { audioUrl } = await teacherApi.generateAiAudio(messageId);
      set((state) => {
        const updateMessages = (messages: AiChatMessage[]): AiChatMessage[] =>
          messages.map((m) =>
            m.id === messageId ? { ...m, audioUrl } : m
          );
        return {
          activeConversation: state.activeConversation
            ? {
                ...state.activeConversation,
                messages: updateMessages(state.activeConversation.messages),
              }
            : null,
          conversations: state.conversations.map((c) => ({
            ...c,
            messages: updateMessages(c.messages),
          })),
        };
      });
      return audioUrl;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to generate audio';
      set({ error: message });
      return null;
    }
  },

  clearError: () => set({ error: null }),
}));
