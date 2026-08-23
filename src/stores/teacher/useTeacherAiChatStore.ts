import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import {
  AiConversation,
  AiChatMessage,
  AiChatReply,
  AiAgentType,
} from '@/types/teacher';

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

export const useTeacherAiChatStore = create<TeacherAiChatState>()(
  devtools((set, get) => ({
    conversations: [],
    activeConversation: null,
    isLoading: false,
    isSending: false,
    error: null,

    fetchConversations: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<AiConversation[]>('/api/teacher/ai/chat/history');
        const list = Array.isArray(res.data) ? res.data : [];
        set({ conversations: list, isLoading: false });
        const activeId = get().activeConversation?.id;
        if (activeId) {
          const updated = list.find((c) => c.id === activeId);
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
        const res = await axiosInstance.post<AiChatReply>('/api/teacher/ai/chat', {
          message,
          conversation_id: conversationId,
          agent_type: agentType,
        });
        const reply = res.data;
        if (reply?.conversation) {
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
      const found = get().conversations.find((c) => c.id === conversationId) ?? null;
      set({ activeConversation: found });
    },

    deleteConversation: async (conversationId) => {
      try {
        await axiosInstance.delete(`/api/teacher/ai/chat/${conversationId}`);
        set((state) => ({
          conversations: state.conversations.filter((c) => c.id !== conversationId),
          activeConversation:
            state.activeConversation?.id === conversationId
              ? null
              : state.activeConversation,
        }));
        notifySuccess('Conversation deleted.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to delete conversation' });
        notifyError(err, 'Failed to delete the conversation. Please try again.');
        return false;
      }
    },

    generateAudio: async (messageId) => {
      try {
        const res = await axiosInstance.post<{ audioUrl: string }>(
          `/api/teacher/ai/chat/messages/${messageId}/audio`
        );
        const url = res.data?.audioUrl;
        if (url) {
          set((state) => {
            const updateMsgs = (msgs: AiChatMessage[]) =>
              msgs.map((m) => (m.id === messageId ? { ...m, audioUrl: url } : m));
            return {
              activeConversation: state.activeConversation
                ? {
                    ...state.activeConversation,
                    messages: updateMsgs(state.activeConversation.messages),
                  }
                : null,
            };
          });
        }
        return url ?? null;
      } catch (err: unknown) {
        set({ error: 'Failed to generate audio' });
        notifyError(err, "Couldn't generate audio for this message. Please try again.");
        return null;
      }
    },

    clearError: () => set({ error: null }),
  }))
);
