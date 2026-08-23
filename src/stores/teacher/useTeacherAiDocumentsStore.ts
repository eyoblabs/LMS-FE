import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import { AiDocument, AiDocumentPayload } from '@/types/teacher';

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

export const useTeacherAiDocumentsStore = create<TeacherAiDocumentsState>()(
  devtools((set) => ({
    documents: [],
    isLoading: false,
    isUploading: false,
    error: null,

    fetchDocuments: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<AiDocument[]>('/api/teacher/ai/documents');
        set({ documents: Array.isArray(res.data) ? res.data : [], isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch documents';
        set({ error: message, isLoading: false });
      }
    },

    uploadDocument: async (payload) => {
      set({ isUploading: true, error: null });
      try {
        const formData = new FormData();
        formData.append('title', payload.title);
        if (payload.author) formData.append('author', payload.author);
        if (payload.language) formData.append('language', payload.language);
        formData.append('file', payload.file);

        const res = await axiosInstance.post<AiDocument>('/api/teacher/ai/documents', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        const created = res.data;
        set((state) => ({
          documents: created ? [created, ...state.documents] : state.documents,
          isUploading: false,
        }));
        notifySuccess('Document uploaded.');
        return created;
      } catch (err: unknown) {
        set({ error: 'Failed to upload document', isUploading: false });
        notifyError(err, 'Failed to upload the document. Please try again.');
        return null;
      }
    },

    updateDocument: async (documentId, payload) => {
      try {
        const res = await axiosInstance.patch<AiDocument>(`/api/teacher/ai/documents/${documentId}`, payload);
        const updated = res.data;
        set((state) => ({
          documents: state.documents.map((d) =>
            d.id === documentId ? { ...d, ...updated } : d
          ),
        }));
        notifySuccess('Document updated.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to update document' });
        notifyError(err, 'Failed to update the document. Please try again.');
        return false;
      }
    },

    deleteDocument: async (documentId) => {
      try {
        await axiosInstance.delete(`/api/teacher/ai/documents/${documentId}`);
        set((state) => ({
          documents: state.documents.filter((d) => d.id !== documentId),
        }));
        notifySuccess('Document deleted.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to delete document' });
        notifyError(err, 'Failed to delete the document. Please try again.');
        return false;
      }
    },

    clearError: () => set({ error: null }),
  }))
);
