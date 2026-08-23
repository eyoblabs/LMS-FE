"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { TeacherView } from "@/data/data";
import { useTeacherUIStore } from "@/stores/teacher";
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


import { Sheet, SheetContent } from "@/components/ui/sheet";

export default function TeacherPortalShell() {
  const { currentView: view, currentModal: modal, setView, setModal, isSidebarCollapsed, toggleSidebar, setSidebarCollapsed } = useTeacherUIStore();
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const [notice, setNotice] = useState(true);
  const [builderOpen, setBuilderOpen] = useState(false);
  const [builderCourseId, setBuilderCourseId] = useState<string | undefined>(undefined);
  const [wizardStep, setWizardStep] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [isDashboardLoading, setIsDashboardLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const loadingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { isLoading: isAuthLoading } = useAuthStore();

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
    }, 1200);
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

  // Compute sidebar margin for main content
  const effectiveCollapsed = isSidebarCollapsed && !isSidebarHovered;
  const sidebarWidth = isMobile ? 0 : effectiveCollapsed ? 72 : 248;

  return (
    <div className={`portal-shell ${darkMode ? "portal-dark" : ""}`}>
      {/* DESKTOP SIDEBAR */}
      {!isMobile && (
        <div className="z-30">
          <TeacherSidebar
            currentView={view}
            onSelectView={(v) => {
              handleSelectView(v);
            }}
            isCollapsed={isSidebarCollapsed}
            onToggleCollapse={() => toggleSidebar()}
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
        className="main transition-all duration-300 min-h-screen relative z-10"
        style={{
          marginLeft: `${sidebarWidth}px`,
          width: `calc(100% - ${sidebarWidth}px)`,
        }}
      >
        {/* TOPBAR */}
        <TeacherTopbar
          currentView={view}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onSelectView={handleSelectView}
          onToggleMobileSidebar={() => toggleSidebar()}
        />

        {/* REVIEW NOTIFICATION BANNER */}
        {notice && !isDashboardLoading && (
          <div className="flex items-center justify-between m-4 sm:m-6 mb-2 p-3 bg-[#E6EAD7] border border-[#D6DCBF] rounded-xl text-xs">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#556B3A] text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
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

        {/* SHIMMER SKELETON LOADING OR MAIN VIEWS */}
        {isDashboardLoading || isAuthLoading ? (
          view === "dashboard" ? <TeacherDashboardSkeleton /> : <TeacherSectionSkeleton />
        ) : (
          <div className="animate-fadeIn">
            {/* VIEW ROUTER */}
            {view === "dashboard" && (
              <TeacherDashboardOverview onSelectView={handleSelectView} onOpenModal={setModal} />
            )}

            {view === "courses" && (
              <TeacherCoursesView
                onOpenModal={setModal}
                onOpenBuilder={(courseId) => {
                  setBuilderCourseId(courseId);
                  setBuilderOpen(true);
                }}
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
              <TeacherReportsView onOpenModal={setModal} />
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

      {/* COURSE BUILDER OVERLAY */}
      {builderOpen && (
        <TeacherCourseBuilder
          key={builderCourseId || "new"}
          courseId={builderCourseId}
          onClose={() => {
            setBuilderOpen(false);
            setBuilderCourseId(undefined);
          }}
          onSubmitForReview={() => {
            setBuilderOpen(false);
            setBuilderCourseId(undefined);
            setModal("submit");
          }}
        />
      )}

      {/* FLOATING AI CHATBOT */}
      <AiChatWidget />
    </div>
  );
}
