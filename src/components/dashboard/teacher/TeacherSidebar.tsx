"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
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
  MoreVertical,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { TeacherView } from "@/data/data";
import { useAuthStore } from "@/app/stores/authStore";

interface TeacherSidebarProps {
  currentView: TeacherView;
  onSelectView: (view: TeacherView) => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function TeacherSidebar({
  currentView,
  onSelectView,
  isCollapsed = false,
  onToggleCollapse,
}: TeacherSidebarProps) {
  const { user } = useAuthStore();
  const teacherName = user?.name || "Dawit Tesfaye";

  // Initials generator
  const initials = teacherName
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || "DT";

  return (
    <aside
      className={`side transition-all duration-300 z-30 ${
        isCollapsed ? "sidebar-collapsed" : ""
      } ${
        isCollapsed ? "w-[72px] px-2" : "w-[248px] px-4"
      }`}
      style={{ width: isCollapsed ? 72 : 248 }}
    >
      {/* BRAND & LOGO HEADER WITH LINK TO HOME */}
      <div
        className={`brand flex items-center border-b border-[#3A473B] ${
          isCollapsed ? "justify-center py-4 px-0" : "justify-between px-2 py-4"
        }`}
      >
        <Link
          href="/"
          className="flex items-center gap-3 overflow-hidden group hover:opacity-90 transition-opacity"
          title="Go to LMS Home"
        >
          <div className="relative w-8 h-8 rounded-full bg-[#282906] flex-shrink-0 flex items-center justify-center border border-[#D9A441]/40 overflow-hidden shadow-sm">
            <Image
              src="/assets/logo.png"
              alt="Gubae LMS Logo"
              width={32}
              height={32}
              className="object-cover"
              onError={(e) => {
                // Fallback to text icon if image fails
                (e.target as HTMLElement).style.display = "none";
              }}
            />
            <span className="text-[#FFFEFA] font-bold text-sm">✣</span>
          </div>

          {!isCollapsed && (
            <div className="brand-text overflow-hidden whitespace-nowrap">
              <b className="font-bricolage text-sm text-[#F5F3E9] block leading-tight tracking-tight">
                Gubae LMS
              </b>
              <span className="text-[11px] text-[#A9B89E] block leading-tight font-medium truncate max-w-[130px]">
                {teacherName}
              </span>
            </div>
          )}
        </Link>

        {/* SIDEBAR OPEN/CLOSE TOGGLE BUTTON */}
        {onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            className={`p-1.5 rounded-lg text-[#A9B89E] hover:text-white hover:bg-[#314032] transition-colors ${
              isCollapsed ? "mt-2" : "ml-auto"
            }`}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        )}
      </div>

      {/* NAVIGATION SECTIONS */}
      <div className="nav-container flex-1 overflow-y-auto py-4 space-y-4">
        {/* OVERVIEW SECTION */}
        <div>
          {!isCollapsed && (
            <div className="nav-section text-[10px] font-bold tracking-wider text-[#8FA385] px-3 mb-1 uppercase">
              OVERVIEW
            </div>
          )}
          <button
            type="button"
            onClick={() => onSelectView("dashboard")}
            title={isCollapsed ? "Dashboard" : undefined}
            className={`nav ${currentView === "dashboard" ? "active" : ""} ${
              isCollapsed ? "justify-center px-0" : ""
            }`}
          >
            <i className="nav-icon-dashboard">
              <LayoutDashboard className="w-4 h-4" />
            </i>
            {!isCollapsed && <span className="lbl-text font-medium">Dashboard</span>}
          </button>
        </div>

        {/* COURSES SECTION */}
        <div>
          {!isCollapsed && (
            <div className="nav-section text-[10px] font-bold tracking-wider text-[#8FA385] px-3 mb-1 uppercase">
              COURSES
            </div>
          )}
          <button
            type="button"
            onClick={() => onSelectView("courses")}
            title={isCollapsed ? "My Courses" : undefined}
            className={`nav ${currentView === "courses" ? "active" : ""} ${
              isCollapsed ? "justify-center px-0" : ""
            }`}
          >
            <i className="nav-icon-courses">
              <BookOpen className="w-4 h-4" />
            </i>
            {!isCollapsed && <span className="lbl-text font-medium">My Courses</span>}
          </button>
          <button
            type="button"
            onClick={() => onSelectView("live-classes")}
            title={isCollapsed ? "Live Classes (2)" : undefined}
            className={`nav ${currentView === "live-classes" ? "active" : ""} ${
              isCollapsed ? "justify-center px-0" : ""
            }`}
          >
            <i className="nav-icon-live">
              <Video className="w-4 h-4" />
            </i>
            {!isCollapsed && (
              <>
                <span className="lbl-text font-medium">Live Classes</span>
                <em className="nav-badge">2</em>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => onSelectView("assignments")}
            title={isCollapsed ? "Assignments (7)" : undefined}
            className={`nav ${currentView === "assignments" ? "active" : ""} ${
              isCollapsed ? "justify-center px-0" : ""
            }`}
          >
            <i className="nav-icon-assignments">
              <FileText className="w-4 h-4" />
            </i>
            {!isCollapsed && (
              <>
                <span className="lbl-text font-medium">Assignments</span>
                <em className="nav-badge">7</em>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => onSelectView("quizzes")}
            title={isCollapsed ? "Quizzes" : undefined}
            className={`nav ${currentView === "quizzes" ? "active" : ""} ${
              isCollapsed ? "justify-center px-0" : ""
            }`}
          >
            <i className="nav-icon-quizzes">
              <HelpCircle className="w-4 h-4" />
            </i>
            {!isCollapsed && <span className="lbl-text font-medium">Quizzes</span>}
          </button>
        </div>

        {/* STUDENTS SECTION */}
        <div>
          {!isCollapsed && (
            <div className="nav-section text-[10px] font-bold tracking-wider text-[#8FA385] px-3 mb-1 uppercase">
              STUDENTS
            </div>
          )}
          <button
            type="button"
            onClick={() => onSelectView("students")}
            title={isCollapsed ? "Student Management" : undefined}
            className={`nav ${currentView === "students" ? "active" : ""} ${
              isCollapsed ? "justify-center px-0" : ""
            }`}
          >
            <i className="nav-icon-students">
              <Users className="w-4 h-4" />
            </i>
            {!isCollapsed && <span className="lbl-text font-medium">Student Management</span>}
          </button>
          <button
            type="button"
            onClick={() => onSelectView("analytics")}
            title={isCollapsed ? "Learning Analytics" : undefined}
            className={`nav ${currentView === "analytics" ? "active" : ""} ${
              isCollapsed ? "justify-center px-0" : ""
            }`}
          >
            <i className="nav-icon-analytics">
              <BarChart3 className="w-4 h-4" />
            </i>
            {!isCollapsed && <span className="lbl-text font-medium">Learning Analytics</span>}
          </button>
          <button
            type="button"
            onClick={() => onSelectView("reports")}
            title={isCollapsed ? "Reports" : undefined}
            className={`nav ${currentView === "reports" ? "active" : ""} ${
              isCollapsed ? "justify-center px-0" : ""
            }`}
          >
            <i className="nav-icon-reports">
              <FileSpreadsheet className="w-4 h-4" />
            </i>
            {!isCollapsed && <span className="lbl-text font-medium">Reports</span>}
          </button>
        </div>

        {/* COMMUNICATION SECTION */}
        <div>
          {!isCollapsed && (
            <div className="nav-section text-[10px] font-bold tracking-wider text-[#8FA385] px-3 mb-1 uppercase">
              COMMUNICATION
            </div>
          )}
          <button
            type="button"
            onClick={() => onSelectView("notifications")}
            title={isCollapsed ? "Notifications (5)" : undefined}
            className={`nav ${currentView === "notifications" ? "active" : ""} ${
              isCollapsed ? "justify-center px-0" : ""
            }`}
          >
            <i className="nav-icon-notifications">
              <Bell className="w-4 h-4" />
            </i>
            {!isCollapsed && (
              <>
                <span className="lbl-text font-medium">Notifications</span>
                <em className="nav-badge">5</em>
              </>
            )}
          </button>
        </div>

        {/* ACCOUNT SECTION */}
        <div>
          {!isCollapsed && (
            <div className="nav-section text-[10px] font-bold tracking-wider text-[#8FA385] px-3 mb-1 uppercase">
              ACCOUNT
            </div>
          )}
          <button
            type="button"
            onClick={() => onSelectView("profile")}
            title={isCollapsed ? "Settings & Profile" : undefined}
            className={`nav ${currentView === "profile" ? "active" : ""} ${
              isCollapsed ? "justify-center px-0" : ""
            }`}
          >
            <i className="nav-icon-settings">
              <Settings className="w-4 h-4" />
            </i>
            {!isCollapsed && <span className="lbl-text font-medium">Settings & Profile</span>}
          </button>
        </div>
      </div>

      {/* FOOTER MINI PROFILE */}
      <div className="side-bottom py-3 border-t border-[#3A473B]">
        <div
          className={`teacher-mini flex items-center ${
            isCollapsed ? "justify-center" : "gap-3 px-2"
          }`}
        >
          <div
            className="avatar w-8 h-8 rounded-full bg-[#D9A441] text-[#352B10] font-bold text-xs flex items-center justify-center flex-shrink-0 shadow-sm"
            title={isCollapsed ? teacherName : undefined}
          >
            {initials}
          </div>
          {!isCollapsed && (
            <>
              <div className="overflow-hidden whitespace-nowrap">
                <b className="text-xs text-[#F5F3E9] block font-bold truncate max-w-[120px]">
                  {teacherName}
                </b>
                <small className="text-[10px] text-[#A9B89E] block">Teacher</small>
              </div>
              <MoreVertical className="w-4 h-4 text-[#A9B89E] ml-auto cursor-pointer hover:text-white" />
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
