"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import BrandSplash from "@/components/ui/brand-splash";
import { useTeacherUIStore } from "@/stores/teacher";
import {
  TeacherSidebar,
  TeacherTopbar,
  TeacherModals,
  NotificationsSocketBridge,
  TeacherProductTour,
  AiChatWidget,
} from "@/components/dashboard/teacher";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { TeacherView } from "@/data/data";

const TEACHER_PORTAL_ROLES = ["teacher", "admin"] as const;

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  const { ready, allowed } = useRoleGuard(TEACHER_PORTAL_ROLES);
  const pathname = usePathname();
  const router = useRouter();

  const {
    currentModal: modal,
    setModal,
    isSidebarCollapsed,
    toggleSidebar,
    setSidebarCollapsed,
  } = useTeacherUIStore();

  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const [notice, setNotice] = useState(true);
  const [wizardStep, setWizardStep] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const wasMobile = useRef(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile && !wasMobile.current) {
        setSidebarCollapsed(true);
      }
      wasMobile.current = mobile;
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [setSidebarCollapsed]);

  // Determine current view key from pathname for sidebar active state
  const getViewFromPathname = (): TeacherView => {
    if (pathname.includes("/courses")) return "courses";
    if (pathname.includes("/live-classes")) return "live-classes";
    if (pathname.includes("/assignments")) return "assignments";
    if (pathname.includes("/quizzes")) return "quizzes";
    if (pathname.includes("/progress-insights")) return "progress-insights";
    if (pathname.includes("/cohorts")) return "cohorts";
    if (pathname.includes("/certificates")) return "certificates";
    if (pathname.includes("/fees")) return "fees";
    if (pathname.includes("/students")) return "students";
    if (pathname.includes("/analytics")) return "analytics";
    if (pathname.includes("/reports")) return "reports";
    if (pathname.includes("/notifications")) return "notifications";
    if (pathname.includes("/messages")) return "messages";
    if (pathname.includes("/audio-feedback")) return "audio-feedback";
    if (pathname.includes("/moderation")) return "moderation";
    if (pathname.includes("/settings")) return "profile";
    return "dashboard";
  };

  const currentView = getViewFromPathname();

  const handleSelectView = (nextView: TeacherView) => {
    if (isMobile) {
      setSidebarCollapsed(true);
    }
    const viewRouteMap: Record<TeacherView, string> = {
      dashboard: "/dashboard/teacher",
      courses: "/dashboard/teacher/courses",
      "live-classes": "/dashboard/teacher/live-classes",
      assignments: "/dashboard/teacher/assignments",
      quizzes: "/dashboard/teacher/quizzes",
      "progress-insights": "/dashboard/teacher/progress-insights",
      cohorts: "/dashboard/teacher/cohorts",
      certificates: "/dashboard/teacher/certificates",
      fees: "/dashboard/teacher/fees",
      students: "/dashboard/teacher/students",
      analytics: "/dashboard/teacher/analytics",
      reports: "/dashboard/teacher/reports",
      notifications: "/dashboard/teacher/notifications",
      messages: "/dashboard/teacher/messages",
      forums: "/dashboard/teacher/forums",
      "audio-feedback": "/dashboard/teacher/audio-feedback",
      moderation: "/dashboard/teacher/moderation",
      profile: "/dashboard/teacher/settings",
    };
    const targetRoute = viewRouteMap[nextView] || "/dashboard/teacher";
    router.push(targetRoute);
  };

  if (!ready || !allowed) {
    return <BrandSplash />;
  }

  const effectiveCollapsed = isSidebarCollapsed && !isSidebarHovered;
  const sidebarWidth = isMobile ? 0 : effectiveCollapsed ? 72 : 248;

  return (
    <div className={`portal-shell ${darkMode ? "portal-dark" : ""}`}>
      {/* DESKTOP SIDEBAR */}
      {!isMobile && (
        <TeacherSidebar
          currentView={currentView}
          onSelectView={handleSelectView}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => toggleSidebar()}
          onHoverChange={setIsSidebarHovered}
        />
      )}

      {/* MOBILE SHEET SIDEBAR */}
      {isMobile && (
        <Sheet open={!isSidebarCollapsed} onOpenChange={(open) => setSidebarCollapsed(!open)}>
          <SheetContent side="left" className="w-[300px] max-w-[85vw] p-0 bg-white text-[#292907] border-r border-[#E8E6DC] shadow-2xl">
            <TeacherSidebar
              currentView={currentView}
              onSelectView={(v) => {
                handleSelectView(v);
                setSidebarCollapsed(true);
              }}
              isMobile={true}
            />
          </SheetContent>
        </Sheet>
      )}

      {/* MAIN CONTENT AREA */}
      <main
        className="main transition-[margin-left] duration-300 min-h-screen"
        style={{
          marginLeft: `${sidebarWidth}px`,
          width: `calc(100% - ${sidebarWidth}px)`,
        }}
      >
        {/* TOPBAR */}
        <TeacherTopbar
          currentView={currentView}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onSelectView={handleSelectView}
          onToggleMobileSidebar={() => toggleSidebar()}
        />

        {/* REVIEW NOTIFICATION BANNER */}
        {notice && (
          <div className="flex items-center justify-between m-4 sm:m-6 mb-2 p-3 bg-[#E6EAD7] border border-[#D6DCBF] rounded-xl text-xs">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#556B3A] text-white flex items-center justify-center text-sm font-bold shrink-0">
                ↗
              </span>
              <div>
                <b className="text-gray-900 font-bold">Your course is with Gemgami</b>
                <p className="text-gray-600 hidden sm:block">
                  &ldquo;The Book of Psalms&rdquo; is being reviewed. We&apos;ll notify you when feedback is ready.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="font-bold text-[#40572D] hover:underline cursor-pointer"
                onClick={() => handleSelectView("courses")}
              >
                View course
              </button>
              <button
                type="button"
                className="text-gray-500 text-lg hover:text-gray-700 cursor-pointer"
                onClick={() => setNotice(false)}
              >
                ×
              </button>
            </div>
          </div>
        )}

        {children}
      </main>

      {/* MODAL LAYER */}
      <TeacherModals
        modal={modal}
        wizardStep={wizardStep}
        onClose={() => {
          setModal("");
          setWizardStep(0);
        }}
        onSelectSelfService={() => {
          setModal("");
          router.push("/dashboard/teacher/courses?builder=new");
        }}
        onSelectAssisted={() => {
          setModal("submit");
          setWizardStep(1);
        }}
        onWizardNext={() => {
          if (wizardStep === 2) {
            setWizardStep(0);
            setModal("");
          } else {
            setWizardStep(2);
          }
        }}
      />

      {/* LIVE NOTIFICATION STREAM (badge + toasts) */}
      <NotificationsSocketBridge />

      {/* FIRST-LOGIN GUIDED TOUR */}
      <TeacherProductTour />

      {/* FLOATING AI CHATBOT */}
      <AiChatWidget />
    </div>
  );
}
