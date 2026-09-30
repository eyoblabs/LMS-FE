"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { CheckCircle2, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { useAdminPaymentsStore } from "@/stores/admin/useAdminPaymentsStore";
import { PaymentsSubViewSkeleton } from "./PaymentsSubViewSkeleton";
import { useI18n } from "@/i18n";
import { GATEWAY_ICON_PATHS, GATEWAY_MODE_KEY, GATEWAY_WEBHOOK_KEY, PAYMENT_PROVIDER_KEY } from "./paymentKeys";

export function GatewaysView() {
  const { gateways, fetchGateways, toggleGateway, testWebhook, isLoading } = useAdminPaymentsStore();
  const [testingId, setTestingId] = useState<string | null>(null);
  const { t } = useI18n();

  useEffect(() => {
    fetchGateways();
  }, [fetchGateways]);

  if (isLoading && gateways.length === 0) {
    return <PaymentsSubViewSkeleton type="cards" />;
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {gateways.map((gw) => (
          <div
            key={gw.id}
            className="p-5 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1E2419] shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#E8E6DC]/60 dark:border-[#2A2F22]/60">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-11 rounded-xl bg-white dark:bg-white/95 border border-[#E8E6DC] dark:border-[#2A2F22] p-1.5 flex items-center justify-center shadow-xs shrink-0 overflow-hidden">
                    <Image
                      src={GATEWAY_ICON_PATHS[gw.provider] || "/icons/icon-wrapper.svg"}
                      alt={gw.name}
                      width={44}
                      height={32}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">{gw.name}</h3>
                    <div className="flex items-center gap-1.5 text-[11px] text-[#7E8272]">
                      <span>{t(PAYMENT_PROVIDER_KEY[gw.provider])}</span> •{" "}
                      <span className="font-mono">{t(GATEWAY_MODE_KEY[gw.mode]).toUpperCase()}</span>
                    </div>
                  </div>
                </div>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={gw.isEnabled}
                    onChange={async (e) => {
                      const next = e.target.checked;
                      await toggleGateway(gw.id, next);
                      if (next) {
                        toast.success(`${gw.name} activated for live checkout.`);
                      } else {
                        toast.warning(`${gw.name} disabled for maintenance.`);
                      }
                    }}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#30402C]"></div>
                </label>
              </div>

              <div className="py-4 space-y-2 text-xs">
                <div className="flex justify-between items-center text-[#7E8272]">
                  <span>{t("adminPayments.supportedCurrencies")}</span>
                  <div className="flex gap-1">
                    {gw.supportedCurrencies.map((c) => (
                      <span key={c} className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#D9A441]/15 text-[#D9A441]">{c}</span>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center text-[#7E8272]">
                  <span>{t("adminPayments.webhookHealth")}</span>
                  <span className="flex items-center gap-1 text-emerald-600 font-semibold"><CheckCircle2 className="w-3 h-3" /> {t(GATEWAY_WEBHOOK_KEY[gw.webhookStatus])}</span>
                </div>
                <div className="flex justify-between items-center text-[#7E8272]">
                  <span>{t("adminPayments.lastHeartbeat")}</span>
                  <span>{new Date(gw.lastSync).toLocaleTimeString()}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E8E6DC]/60 dark:border-[#2A2F22]/60 flex items-center justify-between text-xs">
              <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${gw.isEnabled ? "bg-emerald-500/10 text-emerald-600" : "bg-gray-500/10 text-gray-500"}`}>
                {gw.isEnabled ? t("adminPayments.acceptingLiveTraffic") : t("adminPayments.disabledMaintenance")}
              </span>
              <button
                disabled={testingId === gw.id}
                onClick={async () => {
                  setTestingId(gw.id);
                  const res = await testWebhook(gw.id);
                  setTestingId(null);
                  if (res.success) {
                    toast.success(res.message || `Webhook verified (${res.latencyMs}ms)`);
                  } else {
                    toast.error(res.message || "Webhook verification failed");
                  }
                }}
                className="flex items-center gap-1.5 text-[#7E8272] hover:text-[#292907] dark:hover:text-[#ECE9DD] disabled:opacity-50 transition-colors"
              >
                <RefreshCw className={`w-3 h-3 ${testingId === gw.id ? "animate-spin text-[#D9A441]" : ""}`} />
                {testingId === gw.id ? "Pinging..." : t("adminPayments.testWebhook")}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
