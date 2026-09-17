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
  CourseReviewBanner,
  ConnectionStatusBanner,
  TeacherProductTour,
  TeacherDashboardSkeleton,
  AiChatWidget,
  TeacherApprovalPendingScreen,
} from "@/components/dashboard/teacher";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { TeacherView } from "@/data/data";
import { LanguageProvider } from "@/i18n";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/authStore";
import { ServerCrash, RefreshCw, Home } from "lucide-react";

const TEACHER_PORTAL_ROLES = ["teacher", "admin"] as const;

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  const { ready, allowed } = useRoleGuard(TEACHER_PORTAL_ROLES);
  const { fetchCurrentUser } = useAuthStore();
  const user = useAuthStore((s) => s.user);
  const pathname = usePathname();
  const router = useRouter();

  const {
    currentModal: modal,
    setModal,
    isSidebarCollapsed,
    isSidebarHoverOpen,
    toggleSidebar,
    setSidebarCollapsed,
    setSidebarHoverOpen,
  } = useTeacherUIStore();

  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const [wizardStep, setWizardStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const wasMobile = useRef(false);
  const [connectionTimedOut, setConnectionTimedOut] = useState(false);

  // Only arm the offline card while auth is genuinely unresolved. A role
  // mismatch (ready && !allowed) is handled by useRoleGuard's redirect and
  // must never show "Backend Service Offline".
  useEffect(() => {
    if (ready) return;
    const timeout = setTimeout(() => {
      setConnectionTimedOut(true);
    }, 5000);
    return () => clearTimeout(timeout);
  }, [ready]);

  // 3-phase post-login loading: splash (brand) → shimmer (skeleton) → ready
  const [loadingPhase, setLoadingPhase] = useState<"splash" | "shimmer" | "ready">("splash");
  useEffect(() => {
    if (!ready || !allowed) return; // wait until auth resolves
    // Phase 1: Brand Splash for 1.5 seconds
    const splashTimer = setTimeout(() => {
      setLoadingPhase("shimmer");
    }, 1500);
    return () => clearTimeout(splashTimer);
  }, [ready, allowed]);

  useEffect(() => {
    if (loadingPhase !== "shimmer") return;
    // Phase 2: Shimmer skeleton for 1.5 seconds
    const shimmerTimer = setTimeout(() => {
      setLoadingPhase("ready");
    }, 1500);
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

  const effectiveCollapsed = isSidebarCollapsed && !(isSidebarHoverOpen && isSidebarHovered);

  const handleToggleCollapse = () => {
    if (isSidebarCollapsed) {
      setSidebarCollapsed(false);
      setSidebarHoverOpen(true);
    } else {
      setSidebarCollapsed(true);
      setSidebarHoverOpen(false);
    }
  };

  if (connectionTimedOut && !ready) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF8F2] p-6 text-center">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-[#E8E6DC] shadow-lg flex flex-col items-center gap-4 animate-in fade-in zoom-in-95 duration-200">
          <div className="w-14 h-14 rounded-2xl bg-[#FFF5F5] text-[#C53030] flex items-center justify-center">
            <ServerCrash className="w-7 h-7" />
          </div>
          <h2 className="font-bricolage text-2xl font-bold text-[#292907]">
            Backend Service Offline
          </h2>
          <p className="font-manrope text-sm text-[#55574F] leading-relaxed">
            The frontend cannot connect to the backend server (<code>http://localhost:8000</code>).
            Please run the Django backend service:
          </p>
          <div className="w-full bg-[#FAF8F2] border border-[#E8E6DC] rounded-xl p-3 text-left">
            <p className="text-xs text-[#77796E] font-medium mb-1">In your backend terminal:</p>
            <code className="text-xs font-mono font-bold text-[#30402C] block select-all">
              python manage.py runserver
            </code>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full mt-2">
            <Button
              type="button"
              onClick={() => {
                setConnectionTimedOut(false);
                fetchCurrentUser();
              }}
              className="flex-1 bg-[#30402C] hover:bg-[#40572D] text-white font-bold h-11 rounded-xl cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Retry Connection
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/")}
              className="flex-1 border-[#E8E6DC] hover:bg-[#FAF8F2] text-[#292907] font-semibold h-11 rounded-xl cursor-pointer"
            >
              <Home className="w-4 h-4 mr-2" />
              Go to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Pending-approval gate: unapproved teachers never see the portal shell.
  const isUnapprovedTeacher =
    ready && allowed && user?.role === "teacher" && !user.isApprovedTeacher;

  if (isUnapprovedTeacher) {
    return (
      <LanguageProvider>
        <TeacherApprovalPendingScreen />
      </LanguageProvider>
    );
  }

  // Phase 1: Brand Splash (auth resolving + branded screen)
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
              hoverOpen={isSidebarHoverOpen}
              onToggleCollapse={handleToggleCollapse}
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
          hoverOpen={isSidebarHoverOpen}
          onToggleCollapse={handleToggleCollapse}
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
