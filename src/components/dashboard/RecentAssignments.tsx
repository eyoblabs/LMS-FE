import { AlertCircle, ClipboardList, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { recentAssignmentsData } from "@/data/data";

export function RecentAssignments() {
  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-[#F9F8F4] p-6 mt-4">
      <h2 className="font-bricolage text-lg font-bold text-foreground">Recent Assignments</h2>
      
      <div className="flex flex-col gap-3">
        {recentAssignmentsData.map((assignment, i) => (
          <div key={i} className="group flex items-center justify-between rounded-2xl bg-card p-4 shadow-sm border border-transparent hover:border-brand-gold/30 hover:shadow-md transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border group-hover:border-brand-gold/50 transition-colors">
                {/* Dynamically assign icons based on status, since we moved data to data.ts without importing lucide-react there */}
                {assignment.status === "URGENT" && <AlertCircle className="h-5 w-5 text-red-500 group-hover:scale-110 transition-transform" strokeWidth={1.5} />}
                {assignment.status === "TO DO" && <ClipboardList className="h-5 w-5 text-brand-gold group-hover:scale-110 transition-transform" strokeWidth={1.5} />}
                {assignment.status === "SUBMITTED" && <CheckCircle2 className="h-5 w-5 text-green-600 group-hover:scale-110 transition-transform" strokeWidth={1.5} />}
              </div>
              <div className="flex flex-col justify-center gap-0.5">
                <h3 className="text-sm font-semibold text-foreground group-hover:text-brand-gold transition-colors">{assignment.title}</h3>
                <span className={cn("text-[10px] font-medium", assignment.status === "URGENT" ? "text-red-500" : "text-muted-foreground")}>
                  {assignment.time}
                </span>
              </div>
            </div>
            
            <div className={cn("rounded px-2 py-0.5 text-[9px] font-bold tracking-wider transition-transform group-hover:scale-105", assignment.statusColor)}>
              {assignment.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
