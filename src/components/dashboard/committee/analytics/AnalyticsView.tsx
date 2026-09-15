import {
  ANALYTICS_KPIS,
  REVIEWER_STATS,
  SUBMISSIONS_BY_TYPE,
  WORKFLOW_DISTRIBUTION,
} from "../moderation-mock-data";
import { MetricCards } from "../shared/MetricCards";
import type { AnalyticsBar } from "../moderation-types";

function BarChart({ title, bars }: { title: string; bars: AnalyticsBar[] }) {
  const max = Math.max(...bars.map((bar) => bar.value), 1);
  return (
    <section className="rounded-2xl border border-[#E8E6DC] bg-white p-5 shadow-[0_1px_2px_rgba(41,41,7,0.04)] md:p-6">
      <h3 className="font-bricolage text-lg font-bold text-[#292907]">{title}</h3>
      <div className="mt-5 space-y-3">
        {bars.map((bar) => (
          <div key={bar.label} className="grid grid-cols-[110px_1fr_28px] items-center gap-3">
            <span className="truncate text-[12px] font-medium text-[#556B3A]">{bar.label}</span>
            <div className="h-2.5 overflow-hidden rounded-full bg-[#F2F1EA]">
              <div
                className="h-full rounded-full"
                style={{ width: `${(bar.value / max) * 100}%`, backgroundColor: bar.color }}
              />
            </div>
            <span className="text-right text-[12px] font-bold text-[#292907]">{bar.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AnalyticsView() {
  return (
    <div className="flex flex-col gap-6 pb-10">
      <MetricCards items={ANALYTICS_KPIS} />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <BarChart title="Submissions by Type" bars={SUBMISSIONS_BY_TYPE} />
        <BarChart title="Workflow Distribution" bars={WORKFLOW_DISTRIBUTION} />
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#E8E6DC] bg-white shadow-[0_1px_2px_rgba(41,41,7,0.04)]">
        <div className="border-b border-[#E8E6DC] px-5 py-4">
          <h3 className="font-bricolage text-lg font-bold text-[#292907]">Reviewer Statistics</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-[13px]">
            <thead className="bg-[#FAF9F3] text-[11px] uppercase tracking-[0.08em] text-[#A6A89B]">
              <tr>
                <th className="px-5 py-3 font-bold">Reviewer</th>
                <th className="px-5 py-3 font-bold">Total Reviewed</th>
                <th className="px-5 py-3 font-bold">Approved</th>
                <th className="px-5 py-3 font-bold">Rejected</th>
                <th className="px-5 py-3 font-bold">Avg Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2F1EA]">
              {REVIEWER_STATS.map((row) => (
                <tr key={row.name}>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#152A21] text-[10px] font-bold text-[#D9A441]">
                        {row.initials}
                      </span>
                      <span className="font-semibold text-[#292907]">{row.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 font-semibold text-[#292907]">{row.total}</td>
                  <td className="px-5 py-4 text-[#22A06B] font-semibold">{row.approved}</td>
                  <td className="px-5 py-4 text-[#E24B4A] font-semibold">{row.rejected}</td>
                  <td className="px-5 py-4 text-[#77796E]">{row.avgTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
