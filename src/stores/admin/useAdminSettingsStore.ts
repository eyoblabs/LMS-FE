import { create } from "zustand";
import { SystemSettingsState } from "@/types/admin/settings";

interface AdminSettingsStoreState {
  settings: SystemSettingsState | null;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  fetchSettings: () => Promise<void>;
  updateSettings: (partial: Partial<SystemSettingsState>) => Promise<boolean>;
}

export const useAdminSettingsStore = create<AdminSettingsStoreState>((set) => ({
  settings: null,
  isLoading: false,
  isSaving: false,
  error: null,

  fetchSettings: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch("/api/admin/settings");
      const json = await res.json();
      if (!json.success) throw new Error(json.message || "Failed to load settings");
      set({ settings: json.data });
    } catch (err: unknown) {
      set({ error: err instanceof Error ? err.message : "Failed to fetch settings" });
    } finally {
      set({ isLoading: false });
    }
  },

  updateSettings: async (partial) => {
    set({ isSaving: true, error: null });
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(partial),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || "Failed to save settings");
      set({ settings: json.data });
      return true;
    } catch (err: unknown) {
      set({ error: err instanceof Error ? err.message : "Failed to save settings" });
      return false;
    } finally {
      set({ isSaving: false });
    }
  },
}));
