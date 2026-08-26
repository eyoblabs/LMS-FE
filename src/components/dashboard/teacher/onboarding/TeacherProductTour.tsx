"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { Button } from "@/components/ui/button";

interface TourStep {
  /** Route to navigate to before highlighting. */
  path?: string;
  /** CSS selector of the element to spotlight. Omit for a centered card. */
  selector?: string;
  title: string;
  body: string;
}

const STEPS: TourStep[] = [
  {
    title: "Welcome to Gubaye ✦",
    body: "A quick guided tour of your teacher portal — we'll walk you to each section and show you what it does. Replay anytime from Help.",
  },
  {
    selector: '[data-tour="sidebar-nav"]',
    title: "Everything lives in the sidebar",
    body: "Courses, live classes, assignments, quizzes, forums, fees — every section of your portal is one click away here.",
  },
  {
    path: "/dashboard/teacher/courses",
    selector: '[data-tour="create-course-btn"]',
    title: "Create a course here",
    body: "This wizard starts your first course. It's saved as a draft, you add lessons and upload videos in the builder, then submit for review.",
  },
  {
    path: "/dashboard/teacher/live-classes",
    selector: '[data-tour="schedule-live-btn"]',
    title: "Schedule live classes",
    body: "Pick a course, set the date and time, and go live with one click. Students join from their own portal.",
  },
  {
    path: "/dashboard/teacher/quizzes",
    selector: '[data-tour="create-quiz-btn"]',
    title: "Build auto-scored quizzes",
    body: "Attach quizzes to any course lesson, set a passing score and time limit. Attempts & analytics appear under each quiz.",
  },
  {
    selector: '[data-tour="ai-assistant-launcher"]',
    title: "Let AI do the heavy lifting ✦",
    body: "Open the assistant and switch to Quiz Generator — pick a course, lesson and topic, and AI drafts a full quiz saved straight to My Quizzes.",
  },
  {
    path: "/dashboard/teacher/assignments",
    selector: '[data-tour="create-assignment-btn"]',
    title: "Assign work & grade it",
    body: "Collect student submissions here. When you enter a grade, the student is notified instantly.",
  },
  {
    path: "/dashboard/teacher/forums",
    selector: '[data-tour="forums-new-thread"]',
    title: "Start discussions in Course Forums",
    body: "Every course has its own forum. Post discussion threads, answer questions, and pin or lock threads to keep them tidy.",
  },
  {
    selector: '[data-tour="notifications-bell"]',
    title: "Real-time notifications",
    body: "Forum replies, grades, and alerts reach you instantly — the red dot means something unread is waiting.",
  },
  {
    selector: '[data-tour="global-search"]',
    title: "Find anything, fast",
    body: "Search across courses, students, lessons, quizzes, and live classes from anywhere in the portal.",
  },
  {
    selector: '[data-tour="help-button"]',
    title: "Stuck? Open Help",
    body: "Step-by-step guides for every flow — creating courses, uploading videos, grading — plus you can replay this tour anytime.",
  },
  {
    title: "You're all set 🎉",
    body: "That's the tour! Start by creating your first course — and remember, the ? button in the top bar has detailed guides whenever you need them.",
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

/**
 * Driver.js-style guided product tour that NAVIGATES the portal to each
 * section, spotlights the exact action button, and explains it.
 * Auto-starts once per user; replayable via Help center or the
 * `gubaye:start-tour` window event.
 */
export function TeacherProductTour() {
  const userId = useAuthStore((s) => s.user?.id);
  const router = useRouter();

  const [stepIndex, setStepIndex] = useState(-1);
  const [rect, setRect] = useState<Rect | null>(null);
  const pendingRef = useRef(false);
  const navRef = useRef<(path: string) => void>(() => {});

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
    const step = STEPS[stepIndex];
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
  }, [stepIndex, close]);

  // Bridge for self-referencing reconnect/navigation inside callbacks.
  useEffect(() => {
    navRef.current = (path: string) => router.push(path);
  }, [router]);

  const goTo = useCallback((index: number) => {
    setRect(null);
    setStepIndex(index);
  }, []);

  const next = () => {
    if (stepIndex >= STEPS.length - 1) {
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

  const step = STEPS[stepIndex];
  const isLast = stepIndex === STEPS.length - 1;
  const isFirst = stepIndex === 0;

  const tooltipWidth = 360;
  let tooltipStyle: React.CSSProperties;
  if (rect) {
    const belowTop = rect.top + rect.height + 14;
    const fitsBelow = belowTop + 260 <= window.innerHeight;
    const top = fitsBelow ? belowTop : Math.max(14, rect.top - 274);
    const left = Math.min(
      Math.max(14, rect.left + rect.width / 2 - tooltipWidth / 2),
      window.innerWidth - tooltipWidth - 14
    );
    tooltipStyle = { position: "fixed", top, left, width: tooltipWidth };
  } else {
    tooltipStyle = {
      position: "fixed",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: tooltipWidth,
    };
  }

  return (
    <>
      {/* DIM BACKDROP */}
      {rect ? (
        <div className="fixed inset-0 z-[100000]" />
      ) : (
        <div className="fixed inset-0 z-[100000] bg-[#141A10]/80" />
      )}

      {/* SPOTLIGHT CUTOUT — punches through the dim layer around the target */}
      {rect && (
        <div
          className="fixed z-[100001] rounded-xl ring-2 ring-[#D9A441] transition-all duration-200"
          style={{
            top: rect.top - 6,
            left: rect.left - 6,
            width: rect.width + 12,
            height: rect.height + 12,
            boxShadow: "0 0 0 9999px rgba(20, 26, 16, 0.72)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* TOOLTIP CARD */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={step.title}
        className="fixed z-[100002] bg-white rounded-2xl shadow-2xl p-5 animate-fadeIn"
        style={tooltipStyle}
      >
        {/* DOT CHAIN with descriptors */}
        <div className="flex items-center mb-3" role="tablist" aria-label="Tour steps">
          {STEPS.map((s, i) => (
            <React.Fragment key={i}>
              {i > 0 && (
                <span
                  className={`flex-1 h-px transition-colors ${
                    i <= stepIndex ? "bg-[#556B3A]" : "bg-[#E3E2D8]"
                  }`}
                />
              )}
              <button
                type="button"
                onClick={() => goTo(i)}
                title={`${i}. ${s.title}`}
                aria-label={`Go to step ${i}: ${s.title}`}
                className={`shrink-0 rounded-full transition-all cursor-pointer ${
                  i === stepIndex
                    ? "w-3 h-3 bg-[#556B3A] ring-2 ring-[#D6DCBF]"
                    : i < stepIndex
                    ? "w-2 h-2 bg-[#8AA36E] hover:bg-[#556B3A]"
                    : "w-2 h-2 bg-[#D8D8CC] hover:bg-[#B9BCA9]"
                }`}
              />
            </React.Fragment>
          ))}
        </div>

        <div className="flex items-center justify-between mb-2">
          <span className="font-manrope text-[11px] font-bold text-[#77796E]">
            Step {stepIndex} of {STEPS.length - 2}
          </span>
          <button
            type="button"
            onClick={close}
            className="font-manrope text-xs text-[#A1A397] hover:text-[#292907] cursor-pointer"
          >
            Skip tour
          </button>
        </div>

        <h3 className="font-bricolage text-base font-bold text-[#292907]">{step.title}</h3>
        <p className="mt-1.5 font-manrope text-xs leading-relaxed text-[#38452E]">{step.body}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-manrope text-[11px] text-[#A1A397] truncate pr-2">
            {stepIndex > 0 && stepIndex < STEPS.length - 1 ? `📍 ${step.title}` : ""}
          </span>
          <div className="flex gap-2 shrink-0">
            {!isFirst && (
              <Button variant="outline" size="sm" className="cursor-pointer" onClick={back}>
                Back
              </Button>
            )}
            <Button size="sm" className="bg-[#30402C] hover:bg-[#42563A] cursor-pointer" onClick={next}>
              {isLast ? "Finish" : "Next"}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
