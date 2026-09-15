"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import BrandSplash from "@/components/ui/brand-splash";
import { useTeacherUIStore } from "@/stores/teacher";
import { isDevAuthSkipped } from "@/lib/auth/devSkipAuth";
import {
  TeacherSidebar,
  TeacherTopbar,
  TeacherModals,
  NotificationsSocketBridge,
  CourseReviewBanner,
  ConnectionStatusBanner,
  TeacherProductTour,
  TeacherDashboardSkeleton,
  AiChatWidget,
} from "@/components/dashboard/teacher";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { TeacherView } from "@/data/data";
import { LanguageProvider } from "@/i18n";
import { cn } from "@/lib/utils";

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
  const [wizardStep, setWizardStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const wasMobile = useRef(false);

  // 3-phase post-login loading: splash (brand) → shimmer (skeleton) → ready
  const [loadingPhase, setLoadingPhase] = useState<"splash" | "shimmer" | "ready">(
    isDevAuthSkipped() ? "ready" : "splash",
  );
  useEffect(() => {
    if (isDevAuthSkipped()) return;
    if (!ready || !allowed) return;            // wait until auth resolves
    // Phase 1: Brand Splash for 6 seconds
    const splashTimer = setTimeout(() => {
      setLoadingPhase("shimmer");
    }, 6000);
    return () => clearTimeout(splashTimer);
  }, [ready, allowed]);

  useEffect(() => {
    if (isDevAuthSkipped()) return;
    if (loadingPhase !== "shimmer") return;
    // Phase 2: Shimmer skeleton for 6 seconds
    const shimmerTimer = setTimeout(() => {
      setLoadingPhase("ready");
    }, 6000);
    return () => clearTimeout(shimmerTimer);
  }, [loadingPhase]);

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

  const effectiveCollapsed = isSidebarCollapsed && !isSidebarHovered;

  // Phase 1: Brand Splash (auth resolving + 2s branded screen)
  if (!ready || !allowed || loadingPhase === "splash") {
    return <BrandSplash />;
  }

  // Phase 2: Shimmer skeleton (2s dashboard skeleton with shimmer bars)
  if (loadingPhase === "shimmer") {
    return (
      <LanguageProvider>
        <div className="portal-shell">
          <ConnectionStatusBanner />
          {!isMobile && (
            <TeacherSidebar
              currentView={currentView}
              onSelectView={handleSelectView}
              isCollapsed={isSidebarCollapsed}
              onToggleCollapse={() => toggleSidebar()}
              onHoverChange={setIsSidebarHovered}
            />
          )}
          <main
            className={cn(
              "main transition-[margin-left] duration-300 min-h-screen",
              isMobile
                ? "ml-0 w-full"
                : effectiveCollapsed
                ? "ml-0 md:ml-[72px] md:w-[calc(100%-72px)]"
                : "ml-0 md:ml-[248px] md:w-[calc(100%-248px)]"
            )}
          >
            <TeacherTopbar
              currentView={currentView}
              onSelectView={handleSelectView}
              onToggleMobileSidebar={() => toggleSidebar()}
            />
            <TeacherDashboardSkeleton />
          </main>
        </div>
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
      <div className="portal-shell">
        {/* OFFLINE / ONLINE INDICATOR */}
        <ConnectionStatusBanner />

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
          <SheetContent
            side="left"
            showCloseButton={false}
            className="w-[280px] max-w-[85vw] p-0 bg-white dark:bg-[#1a2318] text-[#292907] dark:text-[#ECE9DD] border-r border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xl overflow-hidden flex flex-col"
          >
            <TeacherSidebar
              currentView={currentView}
              onSelectView={(v) => {
                handleSelectView(v);
                setSidebarCollapsed(true);
              }}
              onToggleCollapse={() => setSidebarCollapsed(true)}
              isMobile={true}
            />
          </SheetContent>
        </Sheet>
      )}

      {/* MAIN CONTENT AREA */}
      <main
        className={cn(
          "main transition-[margin-left] duration-300 min-h-screen",
          isMobile
            ? "ml-0 w-full"
            : effectiveCollapsed
            ? "ml-0 md:ml-[72px] md:w-[calc(100%-72px)]"
            : "ml-0 md:ml-[248px] md:w-[calc(100%-248px)]"
        )}
      >
        {/* TOPBAR */}
        <TeacherTopbar
          currentView={currentView}
          onSelectView={handleSelectView}
          onToggleMobileSidebar={() => toggleSidebar()}
        />

        {/* REVIEW NOTIFICATION BANNER (driven by real notifications) */}
        <CourseReviewBanner onSelectView={handleSelectView} />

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
    </LanguageProvider>
  );
}
