import { create } from "zustand";
import { devtools } from "zustand/middleware";
import axiosInstance from "@/lib/axios";
import { ContactFormSchema } from "@/lib/form-validation";

interface ContactState {
  isSubmitting: boolean;
  error: string | null;
  submitContactForm: (
    data: ContactFormSchema
  ) => Promise<{ success: boolean; message?: string; error?: string }>;
  resetError: () => void;
}

export const useContactStore = create<ContactState>()(
  devtools((set) => ({
    isSubmitting: false,
    error: null,

    submitContactForm: async (data: ContactFormSchema) => {
      set({ isSubmitting: true, error: null });
      try {
        const res = await axiosInstance.post<{ success?: boolean; message?: string }>(
          "/api/contact",
          data
        );
        const message = res.data?.message;
        set({ isSubmitting: false, error: null });
        return { success: true, message };
      } catch (err: unknown) {
        const errorMessage =
          (err as { response?: { data?: { error?: string } } })?.response?.data?.error ||
          (err instanceof Error ? err.message : "Failed to send message. Please try again.");
        set({ isSubmitting: false, error: errorMessage });
        return { success: false, error: errorMessage };
      }
    },

    resetError: () => set({ error: null }),
  }))
);
