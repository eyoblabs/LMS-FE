"use client";

import React from "react";
import { MessageSquare, Bell, MessageCircle } from "lucide-react";
import { useI18n } from "@/i18n";
import { useTeacherSettingsStore, useTeacherMessagingStore } from "@/stores/teacher";
import { TeacherModal, TeacherView } from "@/data/data";
import { PortalHubTabs, type PortalHubTab } from "@/components/shared/PortalHubTabs";
import { PortalQuickGuide } from "@/components/shared/PortalQuickGuide";
import { TeacherMessagingView } from "./TeacherMessagingView";
import { TeacherNotificationsView } from "./TeacherNotificationsView";
import { TeacherForumsView } from "./TeacherForumsView";

interface TeacherCommunicationHubViewProps {
  activeView: TeacherView;
  onSelectTab: (tabView: TeacherView) => void;
  onOpenModal?: (modal: TeacherModal) => void;
}

const COMM_TABS = new Set<TeacherView>(["messages", "notifications", "forums"]);

/**
 * Consolidated Teacher Hub for Direct Messages, Notices, and Class Discussions (Forums).
 */
export function TeacherCommunicationHubView({
  activeView,
  onSelectTab,
  onOpenModal,
}: TeacherCommunicationHubViewProps) {
  const { t } = useI18n();
  const { unreadCount } = useTeacherSettingsStore();
  const { conversations } = useTeacherMessagingStore();
  const unreadMessages = conversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0);

  const activeTab: TeacherView = COMM_TABS.has(activeView) ? activeView : "messages";

  const tabs: PortalHubTab[] = [
    {
      id: "messages",
      label: t("simpleTeacherNav.tabMessages"),
      icon: MessageSquare,
      badge: unreadMessages > 0 ? unreadMessages : undefined,
    },
    {
      id: "notifications",
      label: t("simpleTeacherNav.tabNotifications"),
      icon: Bell,
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
    {
      id: "forums",
      label: t("simpleTeacherNav.tabForums"),
      icon: MessageCircle,
    },
  ];

  return (
    <div>
      <div className="px-4 sm:px-6 pt-4 sm:pt-6 space-y-4">
        <PortalHubTabs
          title={t("simpleTeacherNav.commHubTitle")}
          subtitle={t("simpleTeacherNav.commHubSubtitle")}
          tabs={tabs}
          activeTab={activeTab}
          onSelectTab={(tabId) => onSelectTab(tabId as TeacherView)}
        />
        <PortalQuickGuide
          guideId="teacher-comm"
          title={t("quickGuides.teacherCommTitle")}
          body={t("quickGuides.teacherCommBody")}
        />
      </div>

      {activeTab === "messages" && <TeacherMessagingView />}
      {activeTab === "notifications" && <TeacherNotificationsView onOpenModal={onOpenModal} />}
      {activeTab === "forums" && <TeacherForumsView />}
    </div>
  );
}
