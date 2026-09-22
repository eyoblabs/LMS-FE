"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { TeacherView } from "@/data/data";
import { useTeacherUIStore, useTeacherCoursesStore } from "@/stores/teacher";
import {
  TeacherSidebar,
  TeacherTopbar,
  TeacherDashboardOverview,
  TeacherCoursesView,
  TeacherAnalyticsView,
  TeacherLiveClassesView,
  TeacherAssignmentsView,
  TeacherQuizzesView,
  TeacherNotificationsView,
  TeacherReportsView,
  TeacherStudentManagementView,
  TeacherSettingsView,
  TeacherCourseBuilder,
  TeacherModals,
  CourseReviewBanner,
  ConnectionStatusBanner,
  TeacherDashboardSkeleton,
  TeacherSectionSkeleton,
  TeacherProgressInsightsView,
  TeacherCohortsView,
  TeacherCertificatesView,
  TeacherModerationView,
  TeacherAudioFeedbackView,
  TeacherFeesView,
  TeacherMessagingView,
  TeacherForumsView,
  AiChatWidget,
} from "@/components/dashboard/teacher";
import { useAuthStore } from "@/stores/authStore";
import { CreateCourseWizardModal } from "@/components/dashboard/teacher/courses/create-wizard/CreateCourseWizardModal";


import { Sheet, SheetContent } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export default function TeacherPortalShell() {
  const { currentView: view, currentModal: modal, setView, setModal, isSidebarCollapsed, isSidebarHoverOpen, toggleSidebar, setSidebarCollapsed, setSidebarHoverOpen } = useTeacherUIStore();
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const [builderOpen, setBuilderOpen] = useState(false);
  const [builderCourseId, setBuilderCourseId] = useState<string | undefined>(undefined);
  const [wizardStep, setWizardStep] = useState(0);
  const [createWizardOpen, setCreateWizardOpen] = useState(false);
  const [isDashboardLoading, setIsDashboardLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const loadingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { isLoading: isAuthLoading, initialized } = useAuthStore();

  // Plays the content-area shimmer for `durationMs`. The sidebar and topbar
  // stay mounted the whole time so the portal chrome feels instant.
  const beginContentLoading = useCallback((durationMs: number) => {
    if (loadingTimer.current) clearTimeout(loadingTimer.current);
    setIsDashboardLoading(true);
    loadingTimer.current = setTimeout(() => {
      setIsDashboardLoading(false);
      loadingTimer.current = null;
    }, durationMs);
  }, []);

  // Track viewport width reactively for sidebar margin
  const wasMobile = useRef(false);
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      // On mobile the sidebar behaves as an off-canvas drawer that starts closed.
      // Only force it closed when transitioning INTO mobile, so the user's open
      // drawer isn't yanked shut on every resize within mobile widths.
      if (mobile && !wasMobile.current) {
        setSidebarCollapsed(true);
      }
      wasMobile.current = mobile;
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [setSidebarCollapsed]);

  // On first mount, honor a ?view= deep link and hold the dashboard
  // skeleton for a beat before revealing the real content.
  // isDashboardLoading starts `true`, so only the reveal timer is needed here.
  useEffect(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const initialView = urlParams.get("view") as TeacherView | null;
      if (initialView && initialView !== useTeacherUIStore.getState().currentView) {
        setView(initialView);
      }
    } catch {
      // Fallback
    }
    loadingTimer.current = setTimeout(() => {
      setIsDashboardLoading(false);
      loadingTimer.current = null;
    }, 12000);
    return () => {
      if (loadingTimer.current) clearTimeout(loadingTimer.current);
      loadingTimer.current = null;
    };
  }, [setView]);

  // Every view change — sidebar click, topbar link, search result,
  // banner action — replays the shimmer so navigation feels consistent.
  const prevView = useRef<TeacherView | null>(null);
  useEffect(() => {
    if (prevView.current === null) {
      prevView.current = view;
      return;
    }
    if (prevView.current === view) return;
    prevView.current = view;
    beginContentLoading(view === "dashboard" ? 900 : 550);
  }, [beginContentLoading, view]);

  const handleSelectView = (nextView: TeacherView) => {
    if (nextView === view) return;

    setView(nextView);

    try {
      const url = new URL(window.location.href);
      if (nextView === "dashboard") {
        url.searchParams.delete("view");
      } else {
        url.searchParams.set("view", nextView);
      }
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Fallback
    }

    // On mobile, auto-close the sidebar overlay after navigating
    if (isMobile) {
      setSidebarCollapsed(true);
    }
  };

  const handleWizardNext = () => {
    if (wizardStep === 2) {
      setWizardStep(0);
      setModal("");
    } else {
      setWizardStep(2);
    }
  };

  // Compute sidebar collapse state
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

  return (
    <div className="portal-shell">
      {/* OFFLINE / ONLINE INDICATOR */}
      <ConnectionStatusBanner />

      {/* DESKTOP SIDEBAR */}
      {!isMobile && (
        <div className="z-30">
          <TeacherSidebar
            currentView={view}
            onSelectView={(v) => {
              handleSelectView(v);
            }}
            isCollapsed={isSidebarCollapsed}
            hoverOpen={isSidebarHoverOpen}
            onToggleCollapse={handleToggleCollapse}
            onHoverChange={setIsSidebarHovered}
          />
        </div>
      )}

      {/* MOBILE SHEET SIDEBAR */}
      {isMobile && (
        <Sheet open={!isSidebarCollapsed} onOpenChange={(open) => setSidebarCollapsed(!open)}>
          <SheetContent side="left" className="w-[300px] max-w-[85vw] p-0 bg-[#1d2b20] text-white border-r-0 shadow-2xl">
            <TeacherSidebar
              currentView={view}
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
        className={cn(
          "main transition-all duration-300 min-h-screen relative z-10",
          isMobile
            ? "ml-0 w-full"
            : effectiveCollapsed
            ? "ml-0 md:ml-[72px] md:w-[calc(100%-72px)]"
            : "ml-0 md:ml-[248px] md:w-[calc(100%-248px)]"
        )}
      >
        {/* TOPBAR */}
        <TeacherTopbar
          currentView={view}
          onSelectView={handleSelectView}
          onToggleMobileSidebar={() => toggleSidebar()}
        />

        {/* REVIEW NOTIFICATION BANNER (driven by real notifications) */}
        {!isDashboardLoading && <CourseReviewBanner onSelectView={handleSelectView} />}

        {/* SHIMMER SKELETON LOADING OR MAIN VIEWS */}
        {isDashboardLoading || (!initialized && isAuthLoading) ? (
          view === "dashboard" ? <TeacherDashboardSkeleton /> : <TeacherSectionSkeleton />
        ) : (
          <div className="animate-fadeIn">
            {/* VIEW ROUTER */}
            {view === "dashboard" && (
              <TeacherDashboardOverview
                onSelectView={handleSelectView}
                onOpenModal={setModal}
                onOpenCreateWizard={() => setCreateWizardOpen(true)}
              />
            )}

            {view === "courses" && (
              <TeacherCoursesView
                onOpenModal={setModal}
                onOpenBuilder={(courseId) => {
                  setBuilderCourseId(courseId);
                  setBuilderOpen(true);
                }}
                onOpenCreateWizard={() => setCreateWizardOpen(true)}
              />
            )}

            {view === "analytics" && <TeacherAnalyticsView />}

            {view === "live-classes" && (
              <TeacherLiveClassesView onOpenModal={setModal} />
            )}

            {view === "assignments" && (
              <TeacherAssignmentsView onOpenModal={setModal} />
            )}

            {view === "quizzes" && (
              <TeacherQuizzesView onOpenModal={setModal} />
            )}

            {view === "notifications" && (
              <TeacherNotificationsView onOpenModal={setModal} />
            )}

            {view === "reports" && (
              <TeacherReportsView />
            )}

            {view === "students" && <TeacherStudentManagementView />}

            {view === "profile" && <TeacherSettingsView />}

            {view === "progress-insights" && <TeacherProgressInsightsView />}

            {view === "cohorts" && <TeacherCohortsView />}

            {view === "certificates" && <TeacherCertificatesView />}

            {view === "moderation" && <TeacherModerationView />}

            {view === "audio-feedback" && <TeacherAudioFeedbackView />}

            {view === "fees" && <TeacherFeesView />}

            {view === "messages" && <TeacherMessagingView />}

            {view === "forums" && <TeacherForumsView />}
          </div>
        )}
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
          setBuilderOpen(true);
        }}
        onSelectAssisted={() => {
          setModal("submit");
          setWizardStep(1);
        }}
        onWizardNext={handleWizardNext}
      />

      {/* SHARED CREATE COURSE WIZARD (Dashboard + My Courses) */}
      {createWizardOpen && (
        <CreateCourseWizardModal
          onClose={() => setCreateWizardOpen(false)}
          onSuccess={(courseId) => {
            useTeacherCoursesStore.getState().fetchCourses();
            setBuilderCourseId(courseId);
            setBuilderOpen(true);
          }}
        />
      )}

      {/* COURSE BUILDER OVERLAY */}
      {builderOpen && (
        <TeacherCourseBuilder
          key={builderCourseId || "new"}
          courseId={builderCourseId}
          onClose={() => {
            setBuilderOpen(false);
            setBuilderCourseId(undefined);
          }}
        />
      )}

      {/* FLOATING AI CHATBOT */}
      <AiChatWidget />
    </div>
  );
}
