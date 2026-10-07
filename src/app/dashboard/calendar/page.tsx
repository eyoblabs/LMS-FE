"use client";

import React, { useEffect } from "react";
import { useStudentCalendarStore } from "@/stores/student/useStudentCalendarStore";
import { CalendarHeader } from "@/components/dashboard/student/calendar/CalendarHeader";
import { CalendarBahireHasabBanner } from "@/components/dashboard/student/calendar/CalendarBahireHasabBanner";
import { CalendarFilterToolbar } from "@/components/dashboard/student/calendar/CalendarFilterToolbar";
import { KenatMonthGrid } from "@/components/dashboard/student/calendar/KenatMonthGrid";
import { CalendarDayAgenda } from "@/components/dashboard/student/calendar/CalendarDayAgenda";
import { CalendarSkeleton } from "@/components/dashboard/student/calendar/CalendarSkeleton";

export default function StudentCalendarPage() {
  const { isLoading, events, fetchCalendar } = useStudentCalendarStore();

  useEffect(() => {
    fetchCalendar();
  }, [fetchCalendar]);

  if (isLoading && events.length === 0) {
    return <CalendarSkeleton />;
  }

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Header with Eyebrow, Title & Subtitle */}
      <CalendarHeader />

      {/* 2. Traditional Bahire Hasab & Season Banner */}
      <CalendarBahireHasabBanner />

      {/* 3. Controls Toolbar: Month Switcher, Numerals Toggle & Event Filters */}
      <CalendarFilterToolbar />

      {/* 4. Dual Grid: Kenat Interactive Month Calendar + Daily Agenda */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          <KenatMonthGrid />
        </div>
        <div className="lg:col-span-4">
          <CalendarDayAgenda />
        </div>
      </div>
    </div>
  );
}
