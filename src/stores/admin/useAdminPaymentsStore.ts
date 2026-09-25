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
  payments: [],
  payouts: [],
  gateways: [],
  invoices: [],
  refunds: [],
  stats: null,
  isLoading: false,
  search: "",
  statusFilter: "ALL",
  providerFilter: "ALL",
  viewMode: "table",
  selectedPayment: null,
  isDrawerOpen: false,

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
    try {
      const res = await fetch("/api/admin/payments/payouts");
      const json = await res.json();
      if (json.success) set({ payouts: json.data });
    } catch (err) {
      console.error("Failed to fetch payouts:", err);
    }
  },

  fetchGateways: async () => {
    try {
      const res = await fetch("/api/admin/payments/gateways");
      const json = await res.json();
      if (json.success) set({ gateways: json.data });
    } catch (err) {
      console.error("Failed to fetch gateways:", err);
    }
  },

  fetchInvoices: async () => {
    try {
      const res = await fetch("/api/admin/payments/invoices");
      const json = await res.json();
      if (json.success) set({ invoices: json.data });
    } catch (err) {
      console.error("Failed to fetch invoices:", err);
    }
  },

  fetchRefunds: async () => {
    try {
      const res = await fetch("/api/admin/payments/refunds");
      const json = await res.json();
      if (json.success) set({ refunds: json.data });
    } catch (err) {
      console.error("Failed to fetch refunds:", err);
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
