import { WelcomeHeader } from "./overview/WelcomeHeader";
import { StatCards } from "./overview/StatCards";
import { TodaysSubmissions } from "./overview/TodaysSubmissions";
import { UrgencyCard } from "./overview/UrgencyCard";
import { LiveClassRequests } from "./overview/LiveClassRequests";
import { WorkflowOverview } from "./overview/WorkflowOverview";
import { RecentAuditActivity } from "./overview/RecentAuditActivity";

export function CommitteeDashboardOverview() {
  return (
    <div className="flex flex-col gap-6 pb-10">
      <WelcomeHeader />
      <StatCards />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(280px,1fr)]">
        <TodaysSubmissions />
        <div className="flex flex-col gap-6">
          <UrgencyCard />
          <LiveClassRequests />
        </div>
      </div>

      <WorkflowOverview />
      <RecentAuditActivity />
    </div>
  );
}
