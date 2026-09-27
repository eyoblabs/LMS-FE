"use client";

import React, { useEffect, useMemo } from "react";
import { useAdminCalendarStore } from "@/stores/admin/useAdminCalendarStore";
import { useI18n } from "@/i18n";
import { AcademicCalendarSkeleton } from "./AcademicCalendarSkeleton";
import { AcademicCalendarHeader } from "./AcademicCalendarHeader";
import { AcademicCalendarStatsCards } from "./AcademicCalendarStatsCards";
import { AcademicCalendarToolbar } from "./AcademicCalendarToolbar";
import { AcademicCalendarTimeline } from "./AcademicCalendarTimeline";
import { AcademicCalendarTable } from "./AcademicCalendarTable";
import { AcademicCalendarEventModal } from "./AcademicCalendarEventModal";
import { AcademicCalendarDrawer } from "./AcademicCalendarDrawer";

export function AdminAcademicCalendarView() {
  const {
    events,
    stats,
    isLoading,
    searchQuery,
    typeFilter,
    viewMode,
    calendarFormat,
    selectedEvent,
    isDrawerOpen,
    isFormOpen,
    editingEvent,
    fetchCalendar,
    createEvent,
    updateEvent,
    deleteEvent,
    openDrawer,
    closeDrawer,
    openForm,
    closeForm,
    setSearchQuery,
    setTypeFilter,
    setViewMode,
    toggleCalendarFormat,
  } = useAdminCalendarStore();

  useEffect(() => {
    fetchCalendar();
  }, [fetchCalendar]);

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      const matchType = typeFilter === "All" || e.eventType === typeFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.titleAmharic.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.ethiopianStartDate.toLowerCase().includes(q) ||
        e.startDate.toLowerCase().includes(q);
      return matchType && matchSearch;
    });
  }, [events, typeFilter, searchQuery]);

  const handleExportCSV = () => {
    const headers = "ID,Title,TitleAmharic,Type,StartDateGC,EndDateGC,StartDateEC,EndDateEC,Semester,Status\n";
    const rows = filteredEvents
      .map(
        (e) =>
          `"${e.id}","${e.title}","${e.titleAmharic}","${e.eventType}","${e.startDate}","${e.endDate || ""}","${e.ethiopianStartDate}","${e.ethiopianEndDate || ""}","${e.semester}","${e.status}"`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `academic_calendar_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const { t } = useI18n();

  if (isLoading && events.length === 0) {
    return <AcademicCalendarSkeleton />;
  }

  return (
    <div className="space-y-6 font-manrope animate-in fade-in duration-200">
      <AcademicCalendarHeader
        currentYear={stats?.currentYear || "2019 E.C. (2026/2027)"}
        calendarFormat={calendarFormat}
        isLoading={isLoading}
        onRefresh={fetchCalendar}
        onExport={handleExportCSV}
        onToggleFormat={toggleCalendarFormat}
      />

      <AcademicCalendarStatsCards stats={stats} isLoading={isLoading} />

      <AcademicCalendarToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onAddEvent={() => openForm()}
      />

      {filteredEvents.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826]">
          <p className="text-sm font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
            {t("adminAcademicCalendar.emptyState")}
          </p>
          <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-1">
            {t("adminAcademicCalendar.emptyStateHint")}
          </p>
        </div>
      ) : viewMode === "timeline" ? (
        <AcademicCalendarTimeline
          events={filteredEvents}
          calendarFormat={calendarFormat}
          onInspect={openDrawer}
          onEdit={openForm}
          onDelete={deleteEvent}
        />
      ) : (
        <AcademicCalendarTable
          events={filteredEvents}
          isLoading={isLoading}
          calendarFormat={calendarFormat}
          onInspect={openDrawer}
          onEdit={openForm}
          onDelete={deleteEvent}
        />
      )}

      {isFormOpen && (
        <AcademicCalendarEventModal
          key={editingEvent?.id || "new"}
          event={editingEvent}
          onSave={async (payload) => {
            if (editingEvent) {
              await updateEvent(editingEvent.id, payload);
            } else {
              await createEvent(payload);
            }
          }}
          onCancel={closeForm}
        />
      )}

      <AcademicCalendarDrawer
        event={selectedEvent}
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
        onEdit={openForm}
      />
    </div>
  );
}
