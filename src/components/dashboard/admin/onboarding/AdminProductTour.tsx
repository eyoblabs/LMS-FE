"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useAuthStore } from "@/stores/authStore";
import {
  ADMIN_TOUR_STEPS,
  ADMIN_TOUR_EVENT,
  STORAGE_KEY_ADMIN_TOUR,
} from "./adminTourSteps";
import { AdminTourSpotlight, Rect } from "./AdminTourSpotlight";
import { AdminTourCard } from "./AdminTourCard";

export function AdminProductTour() {
  const [stepIndex, setStepIndex] = useState(-1);
  const [rect, setRect] = useState<Rect | null>(null);
  const user = useAuthStore((s) => s.user);
  const userId = user?.id || user?.email;

  const markCompleted = useCallback(() => {
    try {
      if (userId) {
        window.localStorage.setItem(`${STORAGE_KEY_ADMIN_TOUR}:${userId}`, "1");
      }
    } catch {
      // Storage unavailable
    }
  }, [userId]);

  const closeTour = useCallback(() => {
    setStepIndex(-1);
    setRect(null);
    markCompleted();
  }, [markCompleted]);

  // Auto-start once per user after initial mount
  useEffect(() => {
    if (!userId) return;
    const timer = setTimeout(() => {
      try {
        const done = window.localStorage.getItem(`${STORAGE_KEY_ADMIN_TOUR}:${userId}`);
        if (!done) {
          setStepIndex(0);
        }
      } catch {
        // Storage unavailable
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [userId]);

  // Replay event listener
  useEffect(() => {
    const handleStart = () => setStepIndex(0);
    window.addEventListener(ADMIN_TOUR_EVENT, handleStart);
    return () => window.removeEventListener(ADMIN_TOUR_EVENT, handleStart);
  }, []);

  // Measure target bounding rect
  useEffect(() => {
    if (stepIndex < 0) return;
    const step = ADMIN_TOUR_STEPS[stepIndex];
    if (!step?.selector) {
      const raf = requestAnimationFrame(() => setRect(null));
      return () => cancelAnimationFrame(raf);
    }

    const measure = () => {
      const el = document.querySelector(step.selector!);
      if (el) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          setRect({ top: r.top, left: r.left, width: r.width, height: r.height });
          return;
        }
      }
      setRect(null);
    };

    measure();
    const id = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);

    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [stepIndex]);

  // Keyboard navigation
  useEffect(() => {
    if (stepIndex < 0) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeTour();
      if (e.key === "ArrowRight") {
        if (stepIndex < ADMIN_TOUR_STEPS.length - 1) setStepIndex((i) => i + 1);
        else closeTour();
      }
      if (e.key === "ArrowLeft") {
        setStepIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [stepIndex, closeTour]);

  if (stepIndex < 0) return null;

  const currentStep = ADMIN_TOUR_STEPS[stepIndex];
  if (!currentStep) return null;

  return (
    <>
      <AdminTourSpotlight rect={rect} onClose={closeTour} />
      <AdminTourCard
        step={currentStep}
        stepIndex={stepIndex}
        totalSteps={ADMIN_TOUR_STEPS.length}
        rect={rect}
        onNext={() => {
          if (stepIndex < ADMIN_TOUR_STEPS.length - 1) setStepIndex(stepIndex + 1);
          else closeTour();
        }}
        onBack={() => setStepIndex(Math.max(0, stepIndex - 1))}
        onSkip={closeTour}
        onGoTo={(i) => setStepIndex(i)}
      />
    </>
  );
}
