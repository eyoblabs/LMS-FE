import { create } from 'zustand';
import {
  teacherApi,
  AiDocument,
  AiDocumentPayload,
} from '@/lib/api/teacherApi';

interface TeacherAiDocumentsState {
  documents: AiDocument[];
  isLoading: boolean;
  isUploading: boolean;
  error: string | null;
  fetchDocuments: () => Promise<void>;
  uploadDocument: (payload: { title: string; author?: string; language?: string; file: File }) => Promise<AiDocument | null>;
  updateDocument: (documentId: string, payload: AiDocumentPayload) => Promise<boolean>;
  deleteDocument: (documentId: string) => Promise<boolean>;
  clearError: () => void;
}

export const useTeacherAiDocumentsStore = create<TeacherAiDocumentsState>((set) => ({
  documents: [],
  isLoading: false,
  isUploading: false,
  error: null,

  fetchDocuments: async () => {
    set({ isLoading: true, error: null });
    try {
      const documents = await teacherApi.getAiDocuments();
      set({ documents, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch documents', isLoading: false });
    }
  },

  uploadDocument: async (payload) => {
    set({ isUploading: true, error: null });
    try {
      const created = await teacherApi.uploadAiDocument({
        title: payload.title,
        author: payload.author,
        language: payload.language,
        file: payload.file,
      });
      set((state) => ({
        documents: created ? [created, ...state.documents] : state.documents,
        isUploading: false,
      }));
      return created;
    } catch (err: any) {
      set({ error: err.message || 'Failed to upload document', isUploading: false });
      return null;
    }
  },

  updateDocument: async (documentId, payload) => {
    try {
      const updated = await teacherApi.updateAiDocument(documentId, payload);
      set((state) => ({
        documents: state.documents.map((d) =>
          d.id === documentId ? { ...d, ...updated } : d
        ),
        error: null,
      }));
      return true;
    } catch (err: any) {
      set({ error: err.message || 'Failed to update document' });
      return false;
    }
  },

  deleteDocument: async (documentId) => {
    try {
      await teacherApi.deleteAiDocument(documentId);
      set((state) => ({
        documents: state.documents.filter((d) => d.id !== documentId),
        error: null,
      }));
      return true;
    } catch (err: any) {
      set({ error: err.message || 'Failed to delete document' });
      return false;
    }
  },

  clearError: () => set({ error: null }),
}));
