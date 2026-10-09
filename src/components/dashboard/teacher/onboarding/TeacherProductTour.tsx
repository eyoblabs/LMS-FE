"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import type { TranslationKey } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface TourStepConfig {
  path?: string;
  selector?: string;
  titleKey: TranslationKey;
  bodyKey: TranslationKey;
}

const STEP_CONFIGS: TourStepConfig[] = [
  {
    titleKey: "onboarding.welcomeTitle",
    bodyKey: "onboarding.welcomeBody",
  },
  {
    selector: '[data-tour="sidebar-nav"]',
    titleKey: "onboarding.sidebarTitle",
    bodyKey: "onboarding.sidebarBody",
  },
  {
    path: "/dashboard/teacher/courses",
    selector: '[data-tour="create-course-btn"]',
    titleKey: "onboarding.createCourseTitle",
    bodyKey: "onboarding.createCourseBody",
  },
  {
    path: "/dashboard/teacher/live-classes",
    selector: '[data-tour="schedule-live-btn"]',
    titleKey: "onboarding.scheduleLiveTitle",
    bodyKey: "onboarding.scheduleLiveBody",
  },
  {
    path: "/dashboard/teacher/quizzes",
    selector: '[data-tour="create-quiz-btn"]',
    titleKey: "onboarding.quizzesTitle",
    bodyKey: "onboarding.quizzesBody",
  },
  {
    selector: '[data-tour="ai-assistant-launcher"]',
    titleKey: "onboarding.aiTitle",
    bodyKey: "onboarding.aiBody",
  },
  {
    path: "/dashboard/teacher/assignments",
    selector: '[data-tour="create-assignment-btn"]',
    titleKey: "onboarding.assignmentsTitle",
    bodyKey: "onboarding.assignmentsBody",
  },
  {
    path: "/dashboard/teacher/forums",
    selector: '[data-tour="forums-new-thread"]',
    titleKey: "onboarding.forumsTitle",
    bodyKey: "onboarding.forumsBody",
  },
  {
    selector: '[data-tour="notifications-bell"]',
    titleKey: "onboarding.notificationsTitle",
    bodyKey: "onboarding.notificationsBody",
  },
  {
    selector: '[data-tour="global-search"]',
    titleKey: "onboarding.searchTitle",
    bodyKey: "onboarding.searchBody",
  },
  {
    selector: '[data-tour="help-button"]',
    titleKey: "onboarding.helpTitle",
    bodyKey: "onboarding.helpBody",
  },
  {
    titleKey: "onboarding.readyTitle",
    bodyKey: "onboarding.readyBody",
  },
];

const TOUR_EVENT = "gubaye:start-tour";
export const STORAGE_KEY_TOUR = "gubaye-tour-completed";

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

/** Wait budget for route change + section shimmer + content render (ms). */
const FIND_TIMEOUT_MS = 5000;

export const TeacherProductTour = () => {
  const { t } = useI18n();
  const userId = useAuthStore((s) => s.user?.id);
  const router = useRouter();

  const steps = useMemo(() => {
    return STEP_CONFIGS.map((cfg) => ({
      path: cfg.path,
      selector: cfg.selector,
      title: t(cfg.titleKey),
      body: t(cfg.bodyKey),
    }));
  }, [t]);

  const [stepIndex, setStepIndex] = useState(-1);
  const [rect, setRect] = useState<Rect | null>(null);
  const pendingRef = useRef(false);
  const navRef = useRef<(path: string) => void>(() => { });

  const markCompleted = useCallback(() => {
    try {
      if (userId) window.localStorage.setItem(`${STORAGE_KEY_TOUR}:${userId}`, "1");
    } catch {
      // ignore
    }
  }, [userId]);

  const close = useCallback(() => {
    setStepIndex(-1);
    setRect(null);
    pendingRef.current = false;
    markCompleted();
  }, [markCompleted]);

  // Auto-start once per user (after first paint so targets exist).
  useEffect(() => {
    if (!userId) return;
    const raf = requestAnimationFrame(() => {
      try {
        if (window.localStorage.getItem(`${STORAGE_KEY_TOUR}:${userId}`) !== "1") {
          pendingRef.current = true;
          setTimeout(() => {
            if (pendingRef.current) setStepIndex(0);
          }, 900);
        }
      } catch {
        // storage unavailable - never auto-start
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [userId]);

  // Replay via Help center event.
  useEffect(() => {
    const onStart = () => {
      pendingRef.current = false;
      setStepIndex(0);
    };
    window.addEventListener(TOUR_EVENT, onStart);
    return () => window.removeEventListener(TOUR_EVENT, onStart);
  }, []);

  // Navigate + measure the spotlight target for the current step.
  useEffect(() => {
    if (stepIndex < 0) return;
    const step = steps[stepIndex];
    if (!step) return;
    let cancelled = false;
    let rafId = 0;

    if (!step.selector) {
      rafId = requestAnimationFrame(() => setRect(null));
      return () => cancelAnimationFrame(rafId);
    }

    // Drive the portal to the right section first.
    if (step.path && !window.location.pathname.endsWith(step.path)) {
      navRef.current(step.path);
    }

    const startedAt = Date.now();
    let lastRect: Rect | null = null;

    const tick = () => {
      if (cancelled) return;
      const el = document.querySelector(step.selector!);
      if (el) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 || r.height > 0) {
          lastRect = { top: r.top, left: r.left, width: r.width, height: r.height };
          setRect(lastRect);
        }
        // Keep tracking while visible; stop re-rendering once stable.
        if (Date.now() - startedAt < 1200) {
          rafId = requestAnimationFrame(tick);
        } else {
          const slow = setInterval(() => {
            if (cancelled) {
              clearInterval(slow);
              return;
            }
            updateOnce();
          }, 250);
          return;
        }
      } else if (Date.now() - startedAt < FIND_TIMEOUT_MS) {
        rafId = requestAnimationFrame(tick);
      } else {
        close();
        return;
      }
    };

    const updateOnce = () => {
      const el = document.querySelector(step.selector!);
      if (!el) return;
      const r = el.getBoundingClientRect();
      setRect((prev) =>
        prev && prev.top === r.top && prev.left === r.left && prev.width === r.width ? prev : { top: r.top, left: r.left, width: r.width, height: r.height }
      );
    };

    rafId = requestAnimationFrame(tick);

    const onMove = () => updateOnce();
    window.addEventListener("resize", onMove);
    window.addEventListener("scroll", onMove, true);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onMove);
      window.removeEventListener("scroll", onMove, true);
    };
  }, [stepIndex, steps, close]);

  // Bridge for self-referencing reconnect/navigation inside callbacks.
  useEffect(() => {
    navRef.current = (path: string) => router.push(path);
  }, [router]);

  const goTo = useCallback((index: number) => {
    setRect(null);
    setStepIndex(index);
  }, []);

  const next = () => {
    if (stepIndex >= steps.length - 1) {
      close();
      return;
    }
    goTo(stepIndex + 1);
  };
  const back = () => goTo(Math.max(stepIndex - 1, 0));

  // Keyboard controls.
  useEffect(() => {
    if (stepIndex < 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (stepIndex < 0) return null;

  const step = steps[stepIndex];
  if (!step) return null;
  const isLast = stepIndex === steps.length - 1;
  const isFirst = stepIndex === 0;

  const viewportPadding = 16;
  const isMobileScreen = typeof window !== "undefined" && window.innerWidth < 640;
  const tooltipWidth = isMobileScreen
    ? Math.min(340, window.innerWidth - viewportPadding * 2)
    : Math.min(380, window.innerWidth - viewportPadding * 2);

  const pad = 6;
  const spotLeft = rect ? Math.max(0, rect.left - pad) : 0;
  const spotTop = rect ? Math.max(0, rect.top - pad) : 0;
  const spotWidth =
    rect && typeof window !== "undefined"
      ? Math.min(window.innerWidth - spotLeft, rect.width + pad * 2)
      : 0;
  const spotHeight =
    rect && typeof window !== "undefined"
      ? Math.min(window.innerHeight - spotTop, rect.height + pad * 2)
      : 0;

  let tooltipStyle: React.CSSProperties = {};

  if (!rect || isMobileScreen) {
    // Centered modal on mobile or when no target element
    tooltipStyle = {
      width: `${tooltipWidth}px`,
      maxWidth: `calc(100vw - ${viewportPadding * 2}px)`,
      left: "50%",
      top: "50%",
      transform: "translate(-50%, -50%)",
    };
  } else {
    // Desktop targeted positioning: never overlap or obscure the spotlighted element
    const cardWidth = tooltipWidth;
    const estCardHeight = 280;
    const gap = 16;

    const spotRight = spotLeft + spotWidth;
    const spotBottom = spotTop + spotHeight;

    const spaceRight = window.innerWidth - spotRight - viewportPadding;
    const spaceLeft = spotLeft - viewportPadding;
    const spaceBelow = window.innerHeight - spotBottom - viewportPadding;
    const spaceAbove = spotTop - viewportPadding;

    const isTall = spotHeight > 300 || spotHeight > window.innerHeight * 0.45;

    let top = 0;
    let left = 0;

    if (isTall) {
      // Tall elements (like sidebar): prioritize side positioning so the full section stays visible
      if (spaceRight >= cardWidth + gap) {
        left = spotRight + gap;
        top = Math.max(
          viewportPadding,
          Math.min(window.innerHeight - estCardHeight - viewportPadding, spotTop + 24)
        );
      } else if (spaceLeft >= cardWidth + gap) {
        left = spotLeft - gap - cardWidth;
        top = Math.max(
          viewportPadding,
          Math.min(window.innerHeight - estCardHeight - viewportPadding, spotTop + 24)
        );
      } else if (spaceBelow >= estCardHeight + gap) {
        top = spotBottom + gap;
        left = Math.max(
          viewportPadding,
          Math.min(window.innerWidth - cardWidth - viewportPadding, spotLeft)
        );
      } else {
        top = Math.max(viewportPadding, spotTop - gap - estCardHeight);
        left = Math.max(
          viewportPadding,
          Math.min(window.innerWidth - cardWidth - viewportPadding, spotLeft)
        );
      }
    } else {
      // Standard elements (buttons, inputs, widgets):
      if (spaceBelow >= estCardHeight + gap) {
        top = spotBottom + gap;
        const center = rect.left + rect.width / 2 - cardWidth / 2;
        left = Math.max(
          viewportPadding,
          Math.min(window.innerWidth - cardWidth - viewportPadding, center)
        );
      } else if (spaceAbove >= estCardHeight + gap) {
        top = spotTop - gap - estCardHeight;
        const center = rect.left + rect.width / 2 - cardWidth / 2;
        left = Math.max(
          viewportPadding,
          Math.min(window.innerWidth - cardWidth - viewportPadding, center)
        );
      } else if (spaceRight >= cardWidth + gap) {
        left = spotRight + gap;
        top = Math.max(
          viewportPadding,
          Math.min(window.innerHeight - estCardHeight - viewportPadding, spotTop)
        );
      } else if (spaceLeft >= cardWidth + gap) {
        left = spotLeft - gap - cardWidth;
        top = Math.max(
          viewportPadding,
          Math.min(window.innerHeight - estCardHeight - viewportPadding, spotTop)
        );
      } else {
        if (spaceBelow >= spaceAbove) {
          top = spotBottom + gap;
        } else {
          top = Math.max(viewportPadding, spotTop - gap - estCardHeight);
        }
        const center = rect.left + rect.width / 2 - cardWidth / 2;
        left = Math.max(
          viewportPadding,
          Math.min(window.innerWidth - cardWidth - viewportPadding, center)
        );
      }
    }

    tooltipStyle = {
      width: `${cardWidth}px`,
      maxWidth: `calc(100vw - ${viewportPadding * 2}px)`,
      top: `${top}px`,
      left: `${left}px`,
    };
  }

  const cardBody = (
    <>
      {/* DOT CHAIN with descriptors */}
      <div className="flex items-center mb-3 shrink-0" role="tablist" aria-label={t("onboarding.tourStepsLabel")}>
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            {i > 0 && (
              <span
                className={cn(
                  "flex-1 h-px transition-colors",
                  i <= stepIndex
                    ? "bg-[#556B3A] dark:bg-[#8AA36E]"
                    : "bg-[#E3E2D8] dark:bg-[#2A3624]"
                )}
              />
            )}
            <button
              type="button"
              onClick={() => goTo(i)}
              title={t("onboarding.dotTitle", { n: i, title: s.title })}
              aria-label={t("onboarding.goToStep", { n: i, title: s.title })}
              className={cn(
                "shrink-0 rounded-full transition-all cursor-pointer",
                i === stepIndex
                  ? "w-3 h-3 bg-[#556B3A] dark:bg-[#8AA36E] ring-2 ring-[#D6DCBF] dark:ring-[#40572D]"
                  : i < stepIndex
                    ? "w-2 h-2 bg-[#8AA36E] dark:bg-[#556B3A] hover:bg-[#556B3A]"
                    : "w-2 h-2 bg-[#D8D8CC] dark:bg-[#2A3624] hover:bg-[#B9BCA9]"
              )}
            />
          </React.Fragment>
        ))}
      </div>

      <div className="tt-scroll flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className="font-manrope text-[11px] font-bold text-[#77796E] dark:text-[#9CA3AF]">
            {t("courseCreation.stepOf", { step: stepIndex, total: steps.length - 2 })}
          </span>
          <button
            type="button"
            onClick={close}
            className="font-manrope text-xs text-[#A1A397] dark:text-[#9CA3AF] hover:text-[#292907] dark:hover:text-[#F8F7F0] cursor-pointer"
          >
            {t("onboarding.skipTour")}
          </button>
        </div>

        <h3 className="font-bricolage text-base font-bold text-[#292907] dark:text-[#F8F7F0] flex items-center gap-2">
          {stepIndex === 0 ? (
            <>
              Welcome to Gubaye
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#282906] border border-[#D9A441]/40 overflow-hidden shrink-0 shadow-2xs">
                <Image
                  src="/assets/logo.png"
                  alt="Gubaye Logo"
                  width={20}
                  height={20}
                  className="object-contain"
                />
              </span>
            </>
          ) : (
            step.title
          )}
        </h3>
        <p className="mt-1.5 font-manrope text-xs leading-relaxed text-[#38452E] dark:text-[#D1D5DB]">{step.body}</p>
      </div>

      <div className="mt-4 flex items-center justify-between shrink-0 border-t border-[#E8E6DC] dark:border-[#2A3624] pt-3">
        <span className="font-manrope text-[11px] text-[#A1A397] dark:text-[#9CA3AF] truncate pr-2">
          {stepIndex > 0 && stepIndex < steps.length - 1 ? t("onboarding.stepLocation", { title: step.title }) : ""}
        </span>
        <div className="flex gap-2 shrink-0">
          {!isFirst && (
            <Button variant="outline" size="sm" className="cursor-pointer dark:border-[#2A3624] dark:text-[#D1D5DB] dark:hover:bg-[#202B1D]" onClick={back}>
              {t("courseCreation.back")}
            </Button>
          )}
          <Button size="sm" className="bg-[#30402C] hover:bg-[#42563A] dark:bg-[#3D5237] dark:hover:bg-[#4E6847] text-white cursor-pointer" onClick={next}>
            {isLast ? t("onboarding.finish") : t("onboarding.next")}
          </Button>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* BACKDROP:
          When no target rect exists (welcome / ready steps) or on mobile, show standard dim overlay.
          When a target element is actively spotlighted, render a transparent click-backdrop so the
          target element is 100% visible with ZERO dark tint or blur, while the box-shadow dims the rest.
      */}
      {!rect || isMobileScreen ? (
        <div
          role="presentation"
          className="fixed inset-0 z-[100000] bg-[#141A10]/75 transition-opacity duration-300 pointer-events-auto"
          onClick={close}
        />
      ) : (
        <div
          role="presentation"
          className="fixed inset-0 z-[100000] pointer-events-auto"
          onClick={close}
        />
      )}

      {/* SPOTLIGHT CUTOUT — box-shadow covers the rest of the screen, leaving the inside 100% crystal clear */}
      {rect && !isMobileScreen && (
        <div
          className="spot-cutout fixed z-[100001] rounded-xl ring-2 ring-[#D9A441] shadow-[0_0_24px_rgba(217,164,65,0.45)] transition-all duration-200 pointer-events-none"
          style={{
            top: `${spotTop}px`,
            left: `${spotLeft}px`,
            width: `${spotWidth}px`,
            height: `${spotHeight}px`,
            boxShadow: "0 0 0 9999px rgba(20, 26, 16, 0.75)",
          }}
        />
      )}

      {/* TOOLTIP CARD - Centered flex wrapper for mobile & intro, targeted floating box on desktop */}
      {!rect || isMobileScreen ? (
        <div className="fixed inset-0 z-[100002] pointer-events-none flex items-center justify-center p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label={step.title}
            className="pointer-events-auto w-full max-w-sm bg-white dark:bg-[#182015] border border-[#E8E6DC] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] rounded-2xl shadow-2xl p-5 animate-fadeIn max-h-[85vh] overflow-y-auto"
          >
            {cardBody}
          </div>
        </div>
      ) : (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={step.title}
          className="fixed z-[100002] bg-white dark:bg-[#182015] border border-[#E8E6DC] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] rounded-2xl shadow-2xl p-5 animate-fadeIn max-h-[85vh] overflow-y-auto"
          style={tooltipStyle}
        >
          {cardBody}
        </div>
      )}
    </>
  );
}
