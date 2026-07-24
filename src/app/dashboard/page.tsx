import { SummaryCharts } from "@/components/dashboard/SummaryCharts";
import { ActivePrograms } from "@/components/dashboard/ActivePrograms";
import { ActiveCourses } from "@/components/dashboard/ActiveCourses";
import { UpcomingLiveClasses } from "@/components/dashboard/UpcomingLiveClasses";
import { RecentAssignments } from "@/components/dashboard/RecentAssignments";
import { AcademicProgress } from "@/components/dashboard/AcademicProgress";
import { AttendanceWidget } from "@/components/dashboard/AttendanceWidget";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6 pb-10">
      {/* Sticky Summary Charts Area */}
      <div className="sticky top-[120px] z-40 -mx-6 px-6 -mt-6 pt-6 md:-mx-8 md:px-8 md:-mt-6 md:pt-6 bg-background pb-2 border-b border-border mb-6 shadow-sm transition-colors duration-300">
        <SummaryCharts />
      </div>
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Column Area */}
        <div className="flex-2 flex flex-col gap-6">
          <ActivePrograms />
          <ActiveCourses />
          <UpcomingLiveClasses />
          <RecentAssignments />
        </div>

        {/* Right Sidebar Area */}
        <div className="flex-1 flex flex-col gap-6">
          <AcademicProgress />
          <AttendanceWidget />
        </div>
      </div>
    </div>
  );
}
