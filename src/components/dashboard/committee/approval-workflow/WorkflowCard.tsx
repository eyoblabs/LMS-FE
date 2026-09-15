import { KIND_COLOR } from "../review-mock-data";
import type { WorkflowCard as WorkflowCardType } from "../types";

const STATUS_DOT: Record<WorkflowCardType["status"], string> = {
  pending: "bg-[#D9A441]",
  "under-review": "bg-[#3B82F6]",
  "needs-revision": "bg-[#E07A3D]",
  approved: "bg-[#22A06B]",
  rejected: "bg-[#E24B4A]",
  scheduled: "bg-[#8B5CF6]",
  published: "bg-[#2A9D8F]",
};

interface WorkflowCardProps {
  card: WorkflowCardType;
}

export function WorkflowCard({ card }: WorkflowCardProps) {
  return (
    <article className="rounded-xl border border-[#E8E6DC] bg-white p-3.5 shadow-[0_1px_2px_rgba(41,41,7,0.04)]">
      <div className="flex items-start justify-between gap-2">
        <span className={`text-[11px] font-bold ${KIND_COLOR[card.kind]}`}>{card.kind}</span>
        <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${STATUS_DOT[card.status]}`} />
      </div>
      <h4 className="mt-2 text-[13px] font-semibold leading-snug text-[#292907]">{card.title}</h4>
      <div className="mt-3 flex items-center gap-2">
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E8E6DC] text-[9px] font-bold text-[#556B3A]">
          {card.initials}
        </div>
        <span className="truncate text-[11px] text-[#A6A89B]">{card.author}</span>
      </div>
    </article>
  );
}
