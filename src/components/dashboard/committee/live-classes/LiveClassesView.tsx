"use client";

import { LIVE_CLASS_METRICS, LIVE_CLASS_ROWS } from "../moderation-mock-data";
import { MetricCards } from "../shared/MetricCards";

const STATUS: Record<
  (typeof LIVE_CLASS_ROWS)[number]["status"],
  { label: string; className: string }
> = {
  pending: { label: "Pending", className: "bg-[#FBF6EA] text-[#D9A441]" },
  approved: { label: "Approved", className: "bg-[#E8F6EF] text-[#22A06B]" },
  rejected: { label: "Rejected", className: "bg-[#FCECEC] text-[#E24B4A]" },
};

export function LiveClassesView() {
  return (
    <div className="flex flex-col gap-6 pb-10">
      <MetricCards items={LIVE_CLASS_METRICS} />

      <section className="overflow-hidden rounded-2xl border border-[#E8E6DC] bg-white shadow-[0_1px_2px_rgba(41,41,7,0.04)]">
        <div className="border-b border-[#E8E6DC] px-5 py-4">
          <h3 className="font-bricolage text-lg font-bold text-[#292907]">All Requests</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-[13px]">
            <thead className="bg-[#FAF9F3] text-[11px] uppercase tracking-[0.08em] text-[#A6A89B]">
              <tr>
                <th className="px-5 py-3 font-bold">Class Title</th>
                <th className="px-5 py-3 font-bold">Teacher</th>
                <th className="px-5 py-3 font-bold">Scheduled</th>
                <th className="px-5 py-3 font-bold">Attendees</th>
                <th className="px-5 py-3 font-bold">Status</th>
                <th className="px-5 py-3 font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2F1EA]">
              {LIVE_CLASS_ROWS.map((row) => {
                const status = STATUS[row.status];
                return (
                  <tr key={row.id} className="align-middle">
                    <td className="px-5 py-4 font-semibold text-[#292907]">{row.title}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E8E6DC] text-[10px] font-bold text-[#556B3A]">
                          {row.initials}
                        </span>
                        <span className="text-[#556B3A]">{row.teacher}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-[#77796E]">{row.scheduled}</td>
                    <td className="px-5 py-4 font-semibold text-[#292907]">{row.attendees}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${status.className}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {row.status === "pending" ? (
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            className="h-8 rounded-lg bg-[#22A06B] px-3 text-[11px] font-bold text-white"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            className="h-8 rounded-lg border border-[#E8E6DC] bg-white px-3 text-[11px] font-semibold text-[#556B3A]"
                          >
                            Reschedule
                          </button>
                          <button
                            type="button"
                            className="h-8 rounded-lg border border-[#F5C8C8] bg-white px-3 text-[11px] font-semibold text-[#E24B4A]"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="h-8 rounded-lg border border-[#E8E6DC] bg-white px-3 text-[11px] font-semibold text-[#556B3A]"
                        >
                          View
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
