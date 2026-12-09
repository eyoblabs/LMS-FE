"use client";

import React, { useEffect, useState } from "react";
import { useAdminPaymentsStore } from "@/stores/admin/useAdminPaymentsStore";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { PaymentsHeader } from "./PaymentsHeader";
import { PaymentsStatsCards } from "./PaymentsStatsCards";
import { PaymentsToolbar } from "./PaymentsToolbar";
import { PaymentsTable } from "./PaymentsTable";
import { PaymentsGrid } from "./PaymentsGrid";
import { PaymentsTableSkeleton } from "./PaymentsTableSkeleton";
import { PaymentDetailDrawer } from "./PaymentDetailDrawer";
import { PayoutsView } from "./PayoutsView";
import { GatewaysView } from "./GatewaysView";
import { InvoicesView } from "./InvoicesView";
import { RefundsView } from "./RefundsView";
import { CreditCard, ArrowUpRight, Zap, FileText, RotateCcw } from "lucide-react";
import { useI18n, type TranslationKey } from "@/i18n";

export function AdminPaymentsManagementView() {
  const { currentSubItem, setSubItem, isSimpleMode } = useAdminUIStore();
  const { t } = useI18n();
  const {
    payments,
    stats,
    isLoading,
    viewMode,
    selectedPayment,
    isDrawerOpen,
    fetchPayments,
    updatePaymentStatus,
    setSelectedPayment,
    setDrawerOpen,
  } = useAdminPaymentsStore();

  const [isRefreshing, setIsRefreshing] = useState(false);
  const activeTab = currentSubItem || "transactions";

  const loadData = async () => {
    setIsRefreshing(true);
    await fetchPayments();
    setIsRefreshing(false);
  };

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  const allTabs: { id: string; labelKey: TranslationKey; icon: typeof CreditCard; technical?: boolean }[] = [
    { id: "transactions", labelKey: "adminPayments.tabTransactions", icon: CreditCard },
    { id: "payouts", labelKey: "adminPayments.tabPayouts", icon: ArrowUpRight },
    { id: "gateways", labelKey: "adminPayments.tabGateways", icon: Zap, technical: true },
    { id: "invoices", labelKey: "adminPayments.tabInvoices", icon: FileText },
    { id: "refunds", labelKey: "adminPayments.tabRefunds", icon: RotateCcw },
  ];

  const tabs = allTabs.filter(
    (tab) => !isSimpleMode || !tab.technical || activeTab === tab.id
  );

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <PaymentsHeader onRefresh={loadData} isRefreshing={isRefreshing} />
      <PaymentsStatsCards stats={stats} isLoading={isLoading} />

      <div className="flex items-center gap-1 border-b border-[#E8E6DC] dark:border-[#2A2F22] overflow-x-auto pb-px">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSubItem(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-all shrink-0 ${
                isActive
                  ? "border-[#D9A441] text-[#292907] dark:text-[#ECE9DD]"
                  : "border-transparent text-[#7E8272] hover:text-[#292907] dark:hover:text-[#ECE9DD]"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#D9A441]" : "text-[#7E8272]"}`} />
              <span>{t(tab.labelKey)}</span>
            </button>
          );
        })}
      </div>

      {activeTab === "payouts" && <PayoutsView />}
      {activeTab === "gateways" && <GatewaysView />}
      {activeTab === "invoices" && <InvoicesView />}
      {activeTab === "refunds" && <RefundsView />}
      {activeTab === "transactions" && (
        <div className="space-y-4">
          <PaymentsToolbar />
          {isLoading ? (
            <PaymentsTableSkeleton />
          ) : viewMode === "table" ? (
            <PaymentsTable
              payments={payments}
              onSelect={(p) => {
                setSelectedPayment(p);
                setDrawerOpen(true);
              }}
            />
          ) : (
            <PaymentsGrid
              payments={payments}
              onSelect={(p) => {
                setSelectedPayment(p);
                setDrawerOpen(true);
              }}
            />
          )}
        </div>
      )}

      <PaymentDetailDrawer
        payment={selectedPayment}
        isOpen={isDrawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setSelectedPayment(null);
        }}
        onStatusChange={updatePaymentStatus}
      />
    </div>
  );
}
