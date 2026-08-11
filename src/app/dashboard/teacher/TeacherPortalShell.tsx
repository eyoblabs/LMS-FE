"use client";

import React, { useState, useEffect, useRef } from "react";
import { TeacherView, TeacherModal, teacherFeaturePages } from "@/data/data";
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
} from "@/components/dashboard/teacher";
import { useAuthStore } from "@/app/stores/authStore";


export default function TeacherPortalShell() {
  const [view, setView] = useState<TeacherView>("dashboard");
  const [modal, setModal] = useState<TeacherModal>("");
  const [notice, setNotice] = useState(true);
  const [builderOpen, setBuilderOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDashboardLoading, setIsDashboardLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const loadingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { isLoading: isAuthLoading } = useAuthStore();

  // Track viewport width reactively for sidebar margin
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    // Show shimmer skeleton on initial load for about 1.8s.
    loadingTimer.current = setTimeout(() => {
      setIsDashboardLoading(false);
      loadingTimer.current = null;
    }, 1800);
    return () => {
      if (loadingTimer.current) clearTimeout(loadingTimer.current);
      loadingTimer.current = null;
    };
  }, []);

  const handleSelectView = (nextView: TeacherView) => {
    if (nextView === view && !isDashboardLoading) return;

    if (loadingTimer.current) clearTimeout(loadingTimer.current);
    setView(nextView);
    setIsDashboardLoading(true);
    loadingTimer.current = setTimeout(() => {
      setIsDashboardLoading(false);
      loadingTimer.current = null;
    }, 550);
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
  const sidebarWidth = isMobile ? 0 : isCollapsed ? 72 : 248;

  return (
    <div className={`portal-shell ${darkMode ? "portal-dark" : ""}`}>
      {/* DESKTOP & MOBILE SIDEBAR */}
      <div className={`${isMobileOpen ? "block" : "hidden md:block"}`}>
        <TeacherSidebar
          currentView={view}
          onSelectView={(v) => {
            handleSelectView(v);
            setIsMobileOpen(false);
          }}
          isCollapsed={isCollapsed}
          onToggleCollapse={() => setIsCollapsed((prev) => !prev)}
        />
      </div>

      {/* MOBILE BACKDROP OVERLAY */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* MAIN CONTENT AREA */}
      <main
        className="main transition-all duration-300 min-h-screen"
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
          onToggleMobileSidebar={() => setIsMobileOpen((prev) => !prev)}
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
              <TeacherCoursesView onOpenModal={setModal} onOpenBuilder={() => setBuilderOpen(true)} />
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
          onClose={() => setBuilderOpen(false)}
          onSubmitForReview={() => {
            setBuilderOpen(false);
            setModal("submit");
          }}
        />
      )}
    </div>
  );
}
