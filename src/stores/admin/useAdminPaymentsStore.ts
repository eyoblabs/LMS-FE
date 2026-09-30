import { create } from "zustand";
import {
  PaymentRecord,
  PayoutRecord,
  GatewayConfig,
  InvoiceRecord,
  RefundRecord,
  PaymentStats,
  PaymentStatus,
} from "@/types/admin/payments";

interface PaymentsState {
  payments: PaymentRecord[];
  payouts: PayoutRecord[];
  gateways: GatewayConfig[];
  invoices: InvoiceRecord[];
  refunds: RefundRecord[];
  stats: PaymentStats | null;
  isLoading: boolean;
  search: string;
  statusFilter: PaymentStatus | "ALL";
  providerFilter: string;
  viewMode: "table" | "grid";
  selectedPayment: PaymentRecord | null;
  isDrawerOpen: boolean;
  setSearch: (s: string) => void;
  setStatusFilter: (s: PaymentStatus | "ALL") => void;
  setProviderFilter: (p: string) => void;
  setViewMode: (m: "table" | "grid") => void;
  setSelectedPayment: (p: PaymentRecord | null) => void;
  setDrawerOpen: (o: boolean) => void;
  fetchPayments: () => Promise<void>;
  fetchPayouts: () => Promise<void>;
  fetchGateways: () => Promise<void>;
  fetchInvoices: () => Promise<void>;
  fetchRefunds: () => Promise<void>;
  toggleGateway: (id: string, isEnabled: boolean) => Promise<void>;
  testWebhook: (id: string) => Promise<{ success: boolean; latencyMs?: number; message?: string }>;
  updatePaymentStatus: (id: string, status: PaymentStatus) => Promise<void>;
}

export const useAdminPaymentsStore = create<PaymentsState>((set, get) => ({
  payments: [], payouts: [], gateways: [], invoices: [], refunds: [],
  stats: null, isLoading: false, search: "", statusFilter: "ALL", providerFilter: "ALL",
  viewMode: "table", selectedPayment: null, isDrawerOpen: false,

  setSearch: (search) => set({ search }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  setProviderFilter: (providerFilter) => set({ providerFilter }),
  setViewMode: (viewMode) => set({ viewMode }),
  setSelectedPayment: (selectedPayment) => set({ selectedPayment }),
  setDrawerOpen: (isDrawerOpen) => set({ isDrawerOpen }),

  fetchPayments: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/admin/payments").then((r) => r.json());
      if (res.success) set({ payments: res.data.items, stats: res.data.stats });
    } catch (err) {
      console.error("Failed to fetch payments:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchPayouts: async () => {
    const res = await fetch("/api/admin/payments/payouts").then((r) => r.json()).catch(() => null);
    if (res?.success) set({ payouts: res.data });
  },
  fetchGateways: async () => {
    const res = await fetch("/api/admin/payments/gateways").then((r) => r.json()).catch(() => null);
    if (res?.success) set({ gateways: res.data });
  },
  fetchInvoices: async () => {
    const res = await fetch("/api/admin/payments/invoices").then((r) => r.json()).catch(() => null);
    if (res?.success) set({ invoices: res.data });
  },
  fetchRefunds: async () => {
    const res = await fetch("/api/admin/payments/refunds").then((r) => r.json()).catch(() => null);
    if (res?.success) set({ refunds: res.data });
  },

  toggleGateway: async (id, isEnabled) => {
    set((state) => ({
      gateways: state.gateways.map((g) => (g.id === id ? { ...g, isEnabled } : g)),
    }));
    try {
      const res = await fetch("/api/admin/payments/gateways", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isEnabled }),
      });
      const json = await res.json();
      if (json.success && json.data) {
        set((state) => ({
          gateways: state.gateways.map((g) => (g.id === id ? { ...g, ...json.data } : g)),
        }));
      }
    } catch {
      get().fetchGateways();
    }
  },

  testWebhook: async (id) => {
    try {
      const res = await fetch("/api/admin/payments/gateways", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const json = await res.json();
      if (json.success && json.data) {
        set((state) => ({
          gateways: state.gateways.map((g) =>
            g.id === id
              ? {
                  ...g,
                  ...json.data.gateway,
                  webhookStatus: "healthy",
                  lastSync: json.data.gateway?.lastSync || new Date().toISOString(),
                }
              : g
          ),
        }));
        return { success: true, latencyMs: json.data.latencyMs, message: json.data.message };
      }
      return { success: false, message: json.message || "Webhook test failed" };
    } catch {
      return { success: false, message: "Network connection error" };
    }
  },

  updatePaymentStatus: async (id, status) => {
    try {
      const res = await fetch(`/api/admin/payments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (json.success) {
        await get().fetchPayments();
        if (get().selectedPayment?.id === id) set({ selectedPayment: json.data });
      }
    } catch (err) {
      console.error("Failed to update payment status:", err);
    }
  },
}));
