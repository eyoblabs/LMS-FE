"use client";

import { TEACHER_APPLICATIONS, TEACHER_METRICS } from "../moderation-mock-data";
import { MetricCards } from "../shared/MetricCards";

const STATUS = {
  pending: { label: "Pending", className: "text-[#D9A441]", dot: "bg-[#D9A441]" },
  verified: { label: "Verified", className: "text-[#22A06B]", dot: "bg-[#22A06B]" },
  rejected: { label: "Rejected", className: "text-[#E24B4A]", dot: "bg-[#E24B4A]" },
} as const;

export function TeacherVerificationView() {
  return (
    <div className="flex flex-col gap-6 pb-10">
      <MetricCards items={TEACHER_METRICS} columns="grid-cols-1 md:grid-cols-3" />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {TEACHER_APPLICATIONS.map((teacher) => {
          const status = STATUS[teacher.status];
          return (
            <article
              key={teacher.id}
              className="rounded-2xl border border-[#E8E6DC] bg-white p-5 shadow-[0_1px_2px_rgba(41,41,7,0.04)] md:p-6"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#152A21] text-[12px] font-bold text-[#D9A441]">
                  {teacher.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bricolage text-lg font-bold text-[#292907]">{teacher.name}</h3>
                    <span className={`inline-flex items-center gap-1.5 text-[12px] font-semibold ${status.className}`}>
                      <span className={`h-2 w-2 rounded-full ${status.dot}`} />
                      {status.label}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[12px] text-[#A6A89B]">{teacher.email}</p>
                </div>
              </div>

              <dl className="mt-4 space-y-2 text-[13px]">
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#A6A89B]">
                    Requested Subjects
                  </dt>
                  <dd className="mt-1 font-medium text-[#292907]">{teacher.subjects.join(", ")}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#A6A89B]">
                    Credentials
                  </dt>
                  <dd className="mt-1 text-[#556B3A]">{teacher.credentials}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#A6A89B]">
                    Requested
                  </dt>
                  <dd className="mt-1 text-[#77796E]">{teacher.requestedAt}</dd>
                </div>
              </dl>

              {teacher.status === "pending" ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="h-10 rounded-xl bg-[#22A06B] px-4 text-[13px] font-bold text-white"
                  >
                    Verify Teacher
                  </button>
                  <button
                    type="button"
                    className="h-10 rounded-xl border border-[#F5C8C8] bg-white px-4 text-[13px] font-semibold text-[#E24B4A]"
                  >
                    Reject
                  </button>
                </div>
              ) : (
                <p className="mt-5 text-[12px] text-[#A6A89B]">
                  Reviewed by: <span className="font-semibold text-[#556B3A]">{teacher.reviewedBy}</span>
                </p>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
