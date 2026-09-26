import { create } from "zustand";
import { AuditLogItem, LoginHistoryRecord, SecurityEventRecord, PublishingLogRecord } from "@/types/admin/auditLogs";

interface AdminAuditLogsState {
  activities: AuditLogItem[];
  securityEvents: SecurityEventRecord[];
  loginHistory: LoginHistoryRecord[];
  publishingLogs: PublishingLogRecord[];
  isLoading: boolean;
  error: string | null;
  fetchAuditData: (subItem?: string) => Promise<void>;
}

export const useAdminAuditLogsStore = create<AdminAuditLogsState>((set) => ({
  activities: [],
  securityEvents: [],
  loginHistory: [],
  publishingLogs: [],
  isLoading: false,
  error: null,

  fetchAuditData: async (subItem = "all-activities") => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch(`/api/admin/audit-logs?subItem=${encodeURIComponent(subItem)}`);
      const json = await res.json();
      if (!json.success) throw new Error(json.message || "Failed to load audit logs");

      if (subItem === "security-logs") set({ securityEvents: json.data || [] });
      else if (subItem === "login-history") set({ loginHistory: json.data || [] });
      else if (subItem === "publishing-logs") set({ publishingLogs: json.data || [] });
      else set({ activities: json.data || [] });
    } catch (err: unknown) {
      set({ error: err instanceof Error ? err.message : "Failed to load audit data" });
    } finally {
      set({ isLoading: false });
    }
  },
}));
