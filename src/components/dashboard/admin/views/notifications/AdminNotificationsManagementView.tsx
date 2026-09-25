"use client";

import React, { useEffect, useState } from "react";
import { useAdminNotificationsStore } from "@/stores/admin/useAdminNotificationsStore";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { NotificationsHeader } from "./NotificationsHeader";
import { NotificationsStatsCards } from "./NotificationsStatsCards";
import { NotificationsTable } from "./NotificationsTable";
import { EmailNotificationsView } from "./EmailNotificationsView";
import { SmsNotificationsView } from "./SmsNotificationsView";
import { PushNotificationsView } from "./PushNotificationsView";
import { NotificationDetailDrawer } from "./NotificationDetailDrawer";
import { Bell, Mail, MessageSquare, Radio } from "lucide-react";

export function AdminNotificationsManagementView() {
  const { currentSubItem, setSubItem } = useAdminUIStore();
  const {
    selectedNotification,
    isDrawerOpen,
    fetchNotifications,
    setSelectedNotification,
    setDrawerOpen,
  } = useAdminNotificationsStore();

  const [isRefreshing, setIsRefreshing] = useState(false);
  const activeTab = currentSubItem || "email";

  const loadData = async () => {
    setIsRefreshing(true);
    await fetchNotifications();
    setIsRefreshing(false);
  };

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const tabs = [
    { id: "email", label: "Email Campaigns", icon: Mail },
    { id: "sms", label: "SMS Delivery", icon: MessageSquare },
    { id: "push", label: "Push Broadcasts", icon: Radio },
    { id: "all", label: "All Logs & Telemetry", icon: Bell },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <NotificationsHeader onRefresh={loadData} isRefreshing={isRefreshing} />
      <NotificationsStatsCards />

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
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === "sms" && <SmsNotificationsView />}
      {activeTab === "push" && <PushNotificationsView />}
      {activeTab === "all" && (
        <NotificationsTable
          onSelect={(n) => {
            setSelectedNotification(n);
            setDrawerOpen(true);
          }}
        />
      )}
      {activeTab === "email" && <EmailNotificationsView />}

      <NotificationDetailDrawer
        notification={selectedNotification}
        isOpen={isDrawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setSelectedNotification(null);
        }}
      />
    </div>
  );
}
