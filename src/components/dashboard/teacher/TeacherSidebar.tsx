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
import { useAuthStore } from "@/stores/authStore";
import { useTeacherSettingsStore } from "@/stores/teacher";
import { useI18n } from "@/i18n";
import { SidebarBrandHeader } from "./sidebar/SidebarBrandHeader";
import { SidebarNavButton } from "./sidebar/SidebarNavButton";
import { SidebarFooterProfile } from "./sidebar/SidebarFooterProfile";

interface TeacherSidebarProps {
  currentView: TeacherView;
  onSelectView: (view: TeacherView) => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onHoverChange?: (isHovered: boolean) => void;
  isMobile?: boolean;
}

export function TeacherSidebar({
  currentView,
  onSelectView,
  isCollapsed = false,
  onToggleCollapse,
  onHoverChange,
  isMobile = false,
}: TeacherSidebarProps) {
  const [isHovered, setIsHovered] = useState(false);
  const effectiveCollapsed = isCollapsed && !isHovered;
  const { user } = useAuthStore();
  const { t } = useI18n();
  const teacherName = user?.name || t("common.defaultTeacherName");
  const { unreadCount, fetchUnreadCount } = useTeacherSettingsStore();

  useEffect(() => {
    fetchUnreadCount();
  }, [fetchUnreadCount]);

  const initials =
    teacherName
      .split(" ")
      .map((n) => n[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase() || t("common.defaultTeacherInitials");

  const renderNav = (vKey: TeacherView, iconEl: React.ReactNode, lbl: string, bdg?: number) => (
    <SidebarNavButton
      key={vKey}
      vKey={vKey}
      iconEl={iconEl}
      lbl={lbl}
      badge={bdg}
      dataTour={`nav-${vKey}`}
      currentView={currentView}
      effectiveCollapsed={effectiveCollapsed}
      onSelectView={onSelectView}
    />
  );

  return (
    <aside
      onMouseEnter={() => {
        if (isCollapsed && !isMobile) {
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
      className={`side transition-transform duration-300 ease-in-out bg-white border-r border-[#E8E6DC] flex flex-col ${
        isMobile
          ? `fixed inset-y-0 left-0 z-50 w-70 max-w-[85vw] shadow-2xl ${
              isCollapsed ? "-translate-x-full" : "translate-x-0"
            }`
          : `z-30 ${
              effectiveCollapsed
                ? "sidebar-collapsed -translate-x-full md:translate-x-0"
                : "translate-x-0 shadow-2xl md:shadow-none"
            } ${effectiveCollapsed ? "w-18 px-2" : "w-62 px-3"}`
      }`}
      style={{ width: isMobile ? undefined : effectiveCollapsed ? 72 : 248 }}
    >
      {/* Brand Header */}
      <SidebarBrandHeader
        effectiveCollapsed={effectiveCollapsed}
        isMobile={isMobile}
        onToggleCollapse={onToggleCollapse}
      />

      {/* Navigation Groups */}
      <div data-tour="sidebar-nav" className="nav-container flex-1 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden py-3 space-y-4">
        {/* OVERVIEW */}
        <div>
          {!effectiveCollapsed && (
            <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] px-3 mb-1 uppercase">
              {t("navGroups.overview")}
            </div>
          )}
          {renderNav("dashboard", <LayoutDashboard className="w-4 h-4" />, t("nav.dashboard"))}
        </div>

        {/* COURSES */}
        <div>
          {!effectiveCollapsed && (
            <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] px-3 mb-1 uppercase">
              {t("navGroups.courses")}
            </div>
          )}
          {renderNav("courses", <BookOpen className="w-4 h-4" />, t("nav.myCourses"))}
          {renderNav("live-classes", <Video className="w-4 h-4" />, t("nav.liveClasses"), 2)}
          {renderNav("assignments", <FileText className="w-4 h-4" />, t("nav.assignments"), 7)}
          {renderNav("quizzes", <HelpCircle className="w-4 h-4" />, t("nav.quizzes"))}
        </div>

        {/* TRACKING & DELIVERY */}
        <div>
          {!effectiveCollapsed && (
            <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] px-3 mb-1 uppercase">
              {t("navGroups.tracking")}
            </div>
          )}
          {renderNav("progress-insights", <LineChart className="w-4 h-4" />, t("nav.progressInsights"))}
          {renderNav("cohorts", <CalendarRange className="w-4 h-4" />, t("nav.cohorts"))}
          {renderNav("certificates", <Award className="w-4 h-4" />, t("nav.certificates"))}
          {renderNav("fees", <Wallet className="w-4 h-4" />, t("nav.courseFees"))}
        </div>

        {/* STUDENTS */}
        <div>
          {!effectiveCollapsed && (
            <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] px-3 mb-1 uppercase">
              {t("navGroups.students")}
            </div>
          )}
          {renderNav("students", <Users className="w-4 h-4" />, t("nav.studentManagement"))}
          {renderNav("analytics", <BarChart3 className="w-4 h-4" />, t("nav.analytics"))}
          {renderNav("reports", <FileSpreadsheet className="w-4 h-4" />, t("nav.reports"))}
        </div>

        {/* COMMUNICATION */}
        <div>
          {!effectiveCollapsed && (
            <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] px-3 mb-1 uppercase">
              {t("navGroups.communication")}
            </div>
          )}
          {renderNav("notifications", <Bell className="w-4 h-4" />, t("nav.notifications"), unreadCount)}
          {renderNav("messages", <MessageSquare className="w-4 h-4" />, t("nav.messages"))}
          {renderNav("forums", <MessageCircle className="w-4 h-4" />, t("nav.forums"))}
        </div>

        {/* QUALITY */}
        <div>
          {!effectiveCollapsed && (
            <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] px-3 mb-1 uppercase">
              {t("navGroups.quality")}
            </div>
          )}
          {renderNav("audio-feedback", <Mic className="w-4 h-4" />, t("nav.audioFeedback"))}
          {renderNav("moderation", <ShieldCheck className="w-4 h-4" />, t("nav.moderation"))}
        </div>

        {/* ACCOUNT */}
        <div>
          {!effectiveCollapsed && (
            <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] px-3 mb-1 uppercase">
              {t("navGroups.account")}
            </div>
          )}
          {renderNav("profile", <Settings className="w-4 h-4" />, t("nav.settingsProfile"))}
        </div>
      </div>

      {/* Footer Profile */}
      <SidebarFooterProfile
        teacherName={teacherName}
        initials={initials}
        effectiveCollapsed={effectiveCollapsed}
        onToggleCollapse={onToggleCollapse}
      />
    </aside>
  );
}
