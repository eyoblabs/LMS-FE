"use client";

import React, { useEffect, useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  Video,
  FileText,
  HelpCircle,
  Users,
  BarChart3,
  FileSpreadsheet,
  Bell,
  Settings,
  LineChart,
  CalendarRange,
  Award,
  Wallet,
  ShieldCheck,
  Mic,
  MessageSquare,
  MessageCircle,
} from "lucide-react";
import { TeacherView } from "@/data/data";
import { useTeacherSettingsStore, useTeacherMessagingStore, useTeacherUIStore } from "@/stores/teacher";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";
import { SidebarBrandHeader } from "./sidebar/SidebarBrandHeader";
import { SidebarNavButton } from "./sidebar/SidebarNavButton";
import { SidebarFooterProfile } from "./sidebar/SidebarFooterProfile";

interface TeacherSidebarProps {
  currentView: TeacherView;
  onSelectView: (view: TeacherView) => void;
  isCollapsed?: boolean;
  hoverOpen?: boolean;
  onToggleCollapse?: () => void;
  onHoverChange?: (isHovered: boolean) => void;
  isMobile?: boolean;
}

export function TeacherSidebar({
  currentView,
  onSelectView,
  isCollapsed = false,
  hoverOpen = true,
  onToggleCollapse,
  onHoverChange,
  isMobile = false,
}: TeacherSidebarProps) {
  const [isHovered, setIsHovered] = useState(false);
  const effectiveCollapsed = isCollapsed && (hoverOpen ? !isHovered : true);
  const { t } = useI18n();
  const { isSimpleMode } = useTeacherUIStore();
  const { unreadCount, fetchUnreadCount } = useTeacherSettingsStore();
  const { conversations, fetchConversations } = useTeacherMessagingStore();

  useEffect(() => {
    fetchUnreadCount();
    fetchConversations();

    // Periodically sync conversations to ensure unseen message counts stay accurate
    const interval = setInterval(() => {
      fetchConversations();
    }, 20000);
    return () => clearInterval(interval);
  }, [fetchUnreadCount, fetchConversations]);

  // Real-time unread messages count (strictly real unseen messages, no demo count)
  const realUnread = conversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0);
  const unreadMessagesCount = realUnread > 0 ? realUnread : undefined;
  const totalCommUnread = realUnread + unreadCount > 0 ? realUnread + unreadCount : undefined;

  // Map deep routes onto their consolidated 7-item Simple Mode root view
  const simpleViewMap: Partial<Record<TeacherView, TeacherView>> = {
    cohorts: "courses",
    fees: "courses",
    assignments: "audio-feedback",
    quizzes: "audio-feedback",
    certificates: "audio-feedback",
    moderation: "audio-feedback",
    "progress-insights": "students",
    analytics: "students",
    reports: "students",
    notifications: "messages",
    forums: "messages",
  };
  const activeNavView = isSimpleMode ? (simpleViewMap[currentView] || currentView) : currentView;

  const renderNav = (vKey: TeacherView, iconEl: React.ReactNode, lbl: string, bdg?: number) => (
    <SidebarNavButton
      key={vKey}
      vKey={vKey}
      iconEl={iconEl}
      lbl={lbl}
      badge={bdg}
      dataTour={`nav-${vKey}`}
      currentView={activeNavView}
      effectiveCollapsed={effectiveCollapsed}
      onSelectView={onSelectView}
    />
  );

  return (
    <aside
      data-tour="sidebar-nav"
      onMouseEnter={() => {
        if (hoverOpen && isCollapsed && !isMobile) {
          setIsHovered(true);
          onHoverChange?.(true);
        }
      }}
      onMouseLeave={() => {
        if (!isMobile) {
          setIsHovered(false);
          onHoverChange?.(false);
        }
      }}
      className={cn(
        "side transition-all duration-300 ease-in-out bg-white dark:bg-[#1a2318] text-[#292907] dark:text-[#ECE9DD] flex flex-col",
        isMobile
          ? "w-full h-full relative inset-auto shadow-none border-r-0"
          : `fixed top-0 left-0 h-screen border-r border-[#E8E6DC] dark:border-[#2A2F22] z-30 ${effectiveCollapsed
            ? "sidebar-collapsed -translate-x-full md:translate-x-0 w-18"
            : "translate-x-0 shadow-2xl md:shadow-none w-62"
          }`
      )}
    >
      {/* Brand Header */}
      <SidebarBrandHeader
        effectiveCollapsed={effectiveCollapsed}
        isMobile={isMobile}
        onToggleCollapse={onToggleCollapse}
      />

      {/* Navigation Groups */}
      <div className="nav-container flex-1 overflow-y-auto overflow-x-hidden scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden px-2.5 py-3 space-y-3">
        {isSimpleMode ? (
          <div className="space-y-1">
            {renderNav("dashboard", <LayoutDashboard className="w-4 h-4" />, t("simpleTeacherNav.today"))}
            {renderNav("courses", <BookOpen className="w-4 h-4" />, t("simpleTeacherNav.myCourses"))}
            {renderNav("audio-feedback", <Mic className="w-4 h-4" />, t("simpleTeacherNav.studentWork"))}
            {renderNav("live-classes", <Video className="w-4 h-4" />, t("simpleTeacherNav.liveClasses"))}
            {renderNav("students", <Users className="w-4 h-4" />, t("simpleTeacherNav.myStudents"))}
            {renderNav(
              "messages",
              <MessageSquare className="w-4 h-4" />,
              t("simpleTeacherNav.messagesAndNotices"),
              totalCommUnread
            )}
            <div className="w-full h-px bg-[#E8E6DC]/80 dark:bg-[#2A2F22] my-2" />
            {renderNav("profile", <Settings className="w-4 h-4" />, t("simpleTeacherNav.settings"))}
          </div>
        ) : (
          <>
            {/* OVERVIEW */}
            <div className="space-y-0.5">
              {!effectiveCollapsed ? (
                <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] dark:text-[#7E8272] px-3 pt-1 pb-0.5 uppercase select-none truncate">
                  {t("navGroups.overview")}
                </div>
              ) : null}
              {renderNav("dashboard", <LayoutDashboard className="w-4 h-4" />, t("nav.dashboard"))}
            </div>

            {/* COURSES */}
            <div className="space-y-0.5">
              {!effectiveCollapsed ? (
                <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] dark:text-[#7E8272] px-3 pt-2 pb-0.5 uppercase select-none truncate">
                  {t("navGroups.courses")}
                </div>
              ) : (
                <div className="w-6 h-px bg-[#E8E6DC]/80 dark:bg-[#2A2F22] mx-auto my-1.5" />
              )}
              {renderNav("courses", <BookOpen className="w-4 h-4" />, t("nav.myCourses"))}
              {renderNav("live-classes", <Video className="w-4 h-4" />, t("nav.liveClasses"))}
              {renderNav("assignments", <FileText className="w-4 h-4" />, t("nav.assignments"))}
              {renderNav("quizzes", <HelpCircle className="w-4 h-4" />, t("nav.quizzes"))}
            </div>

            {/* TRACKING & DELIVERY */}
            <div className="space-y-0.5">
              {!effectiveCollapsed ? (
                <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] dark:text-[#7E8272] px-3 pt-2 pb-0.5 uppercase select-none truncate">
                  {t("navGroups.tracking")}
                </div>
              ) : (
                <div className="w-6 h-px bg-[#E8E6DC]/80 dark:bg-[#2A2F22] mx-auto my-1.5" />
              )}
              {renderNav("progress-insights", <LineChart className="w-4 h-4" />, t("nav.progressInsights"))}
              {renderNav("cohorts", <CalendarRange className="w-4 h-4" />, t("nav.cohorts"))}
              {renderNav("certificates", <Award className="w-4 h-4" />, t("nav.certificates"))}
              {renderNav("fees", <Wallet className="w-4 h-4" />, t("nav.courseFees"))}
            </div>

            {/* STUDENTS */}
            <div className="space-y-0.5">
              {!effectiveCollapsed ? (
                <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] dark:text-[#7E8272] px-3 pt-2 pb-0.5 uppercase select-none truncate">
                  {t("navGroups.students")}
                </div>
              ) : (
                <div className="w-6 h-px bg-[#E8E6DC]/80 dark:bg-[#2A2F22] mx-auto my-1.5" />
              )}
              {renderNav("students", <Users className="w-4 h-4" />, t("nav.studentManagement"))}
              {renderNav("analytics", <BarChart3 className="w-4 h-4" />, t("nav.analytics"))}
              {renderNav("reports", <FileSpreadsheet className="w-4 h-4" />, t("nav.reports"))}
            </div>

            {/* COMMUNICATION */}
            <div className="space-y-0.5">
              {!effectiveCollapsed ? (
                <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] dark:text-[#7E8272] px-3 pt-2 pb-0.5 uppercase select-none truncate">
                  {t("navGroups.communication")}
                </div>
              ) : (
                <div className="w-6 h-px bg-[#E8E6DC]/80 dark:bg-[#2A2F22] mx-auto my-1.5" />
              )}
              {renderNav("notifications", <Bell className="w-4 h-4" />, t("nav.notifications"), unreadCount)}
              {renderNav("messages", <MessageSquare className="w-4 h-4" />, t("nav.messages"), unreadMessagesCount)}
              {renderNav("forums", <MessageCircle className="w-4 h-4" />, t("nav.forums"))}
            </div>

            {/* QUALITY */}
            <div className="space-y-0.5">
              {!effectiveCollapsed ? (
                <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] dark:text-[#7E8272] px-3 pt-2 pb-0.5 uppercase select-none truncate">
                  {t("navGroups.quality")}
                </div>
              ) : (
                <div className="w-6 h-px bg-[#E8E6DC]/80 dark:bg-[#2A2F22] mx-auto my-1.5" />
              )}
              {renderNav("audio-feedback", <Mic className="w-4 h-4" />, t("nav.audioFeedback"))}
              {renderNav("moderation", <ShieldCheck className="w-4 h-4" />, t("nav.moderation"))}
            </div>

            {/* ACCOUNT */}
            <div className="space-y-0.5">
              {!effectiveCollapsed ? (
                <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] dark:text-[#7E8272] px-3 pt-2 pb-0.5 uppercase select-none truncate">
                  {t("navGroups.account")}
                </div>
              ) : (
                <div className="w-6 h-px bg-[#E8E6DC]/80 dark:bg-[#2A2F22] mx-auto my-1.5" />
              )}
              {renderNav("profile", <Settings className="w-4 h-4" />, t("nav.settingsProfile"))}
            </div>
          </>
        )}
      </div>

      {/* Footer Collapse Control */}
      <SidebarFooterProfile
        effectiveCollapsed={effectiveCollapsed}
        onToggleCollapse={onToggleCollapse}
      />
    </aside>
  );
}
