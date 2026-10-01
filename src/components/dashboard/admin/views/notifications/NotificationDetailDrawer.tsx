"use client";

import React from "react";
import { X } from "lucide-react";
import { NotificationRecord } from "@/types/admin/notifications";

interface NotificationDetailDrawerProps {
  notification: NotificationRecord | null;
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationDetailDrawer({ notification, isOpen, onClose }: NotificationDetailDrawerProps) {
  if (!isOpen || !notification) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Exact Frosted Glass Backdrop */}
      <div
        role="presentation"
        onClick={onClose}
        className="fixed inset-0 bg-black/20 backdrop-blur-md transition-opacity"
        style={{ backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-[#1A2218] border-l border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xl flex flex-col justify-between">
          <div className="p-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E6DC] dark:border-[#2A2F22]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D9A441]">Delivery Audit</span>
                <h2 className="text-lg font-bold text-[#292907] dark:text-[#ECE9DD] font-manrope">{notification.title}</h2>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-black/5 text-[#7E8272]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-xs">
              <div className="p-3.5 rounded-xl bg-[#F8F7F0] dark:bg-[#151B13] border border-[#E8E6DC] dark:border-[#2A2F22] space-y-2">
                <div className="flex justify-between items-center text-[#7E8272]">
                  <span>Recipient</span> <span className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{notification.userEmail}</span>
                </div>
                <div className="flex justify-between items-center text-[#7E8272]">
                  <span>Channel</span> <span className="font-bold text-[#D9A441]">{notification.channel}</span>
                </div>
                <div className="flex justify-between items-center text-[#7E8272]">
                  <span>Status</span>{" "}
                  <span className={notification.isRead ? "text-emerald-600 dark:text-emerald-400 font-semibold" : "text-[#D9A441] font-bold"}>
                    {notification.isRead ? "Read" : "Unread"}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[#7E8272]">
                  <span>Timestamp</span> <span>{new Date(notification.createdAt).toLocaleString()}</span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-[#292907] dark:text-[#ECE9DD] uppercase text-[10px] tracking-wider mb-2">Message Payload</h4>
                <div className="p-3.5 rounded-xl bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-[#292907] dark:text-[#ECE9DD] leading-relaxed">
                  {notification.body}
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/50 dark:bg-[#141B12]/50 flex items-center justify-end">
            <button onClick={onClose} className="px-4 py-2 rounded-lg bg-[#30402C] text-white text-xs font-bold">
              Close Audit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
