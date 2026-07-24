import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { recentNotificationsData } from "@/data/data";

export function ActivityFeed() {
  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-sm font-semibold text-foreground">Recent Notifications</h2>
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white shadow-sm">
          {recentNotificationsData.length}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {recentNotificationsData.map((activity) => (
          <div key={activity.id} className="group flex flex-col gap-1 rounded-2xl bg-[#F9F8F4] p-4 transition-all cursor-pointer border border-transparent hover:border-brand-gold/30 hover:shadow-md hover:-translate-y-0.5">
            <h4 className="text-xs font-semibold group-hover:text-brand-gold transition-colors">{activity.title}</h4>
            <p className="text-[10px] text-muted-foreground">{activity.description}</p>
            <span className="text-[10px] font-bold text-foreground mt-1 opacity-70 group-hover:opacity-100 transition-opacity">{activity.time}</span>
          </div>
        ))}
      </div>
      
      <div className="mt-6 flex justify-center">
        <Button className="h-8 rounded-full bg-brand-gold hover:bg-brand-gold/90 px-6 text-[10px] font-bold text-white flex items-center gap-2 transition-transform hover:scale-105 shadow-sm hover:shadow-md">
          See All Activity <ArrowRight className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
}
