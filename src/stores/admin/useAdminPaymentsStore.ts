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

  setSearch: (search: string) => void;
  setStatusFilter: (status: PaymentStatus | "ALL") => void;
  setProviderFilter: (provider: string) => void;
  setViewMode: (mode: "table" | "grid") => void;
  setSelectedPayment: (payment: PaymentRecord | null) => void;
  setDrawerOpen: (open: boolean) => void;

  fetchPayments: () => Promise<void>;
  fetchPayouts: () => Promise<void>;
  fetchGateways: () => Promise<void>;
  fetchInvoices: () => Promise<void>;
  fetchRefunds: () => Promise<void>;
  toggleGateway: (id: string, isEnabled: boolean) => Promise<void>;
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
      const res = await fetch("/api/admin/payments");
      const json = await res.json();
      if (json.success) set({ payments: json.data.items, stats: json.data.stats });
    } catch (err) {
      console.error("Failed to fetch payments:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchPayouts: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/admin/payments/payouts").then((r) => r.json());
      if (res.success) set({ payouts: res.data });
    } catch (e) {
      console.error(e);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchGateways: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/admin/payments/gateways").then((r) => r.json());
      if (res.success) set({ gateways: res.data });
    } catch (e) {
      console.error(e);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchInvoices: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/admin/payments/invoices").then((r) => r.json());
      if (res.success) set({ invoices: res.data });
    } catch (e) {
      console.error(e);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchRefunds: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/admin/payments/refunds").then((r) => r.json());
      if (res.success) set({ refunds: res.data });
    } catch (e) {
      console.error(e);
    } finally {
      set({ isLoading: false });
    }
  },

  toggleGateway: async (id, isEnabled) => {
    try {
      const res = await fetch("/api/admin/payments/gateways", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isEnabled }),
      });
      const json = await res.json();
      if (json.success) get().fetchGateways();
    } catch (err) {
      console.error("Failed to toggle gateway:", err);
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
