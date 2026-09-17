"use client";

import React, { useEffect } from "react";
import { useStudentCalendarStore } from "@/stores/student/useStudentCalendarStore";
import { CalendarHeader } from "@/components/dashboard/student/calendar/CalendarHeader";
import { CalendarList } from "@/components/dashboard/student/calendar/CalendarList";

export default function StudentCalendarPage() {
  const { events, fetchCalendar } = useStudentCalendarStore();

  useEffect(() => {
    fetchCalendar();
  }, [fetchCalendar]);

  return (
    <div className="space-y-6 pb-12">
      <CalendarHeader />
      <CalendarList events={events} />
    </div>
  );
}
