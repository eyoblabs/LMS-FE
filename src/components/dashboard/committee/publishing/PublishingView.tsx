"use client";

import { KIND_COLOR, PUBLISH_LIVE, PUBLISH_READY, PUBLISH_SCHEDULED } from "../review-mock-data";

export function PublishingView() {
  return (
    <div className="flex flex-col gap-6 pb-10">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          { label: "Ready to Publish", value: PUBLISH_READY.length, hint: "Approved, awaiting release." },
          { label: "Scheduled", value: PUBLISH_SCHEDULED.length, hint: "Queued for future release." },
          { label: "Published", value: PUBLISH_LIVE.length, hint: "Live on platform." },
        ].map((stat) => (
          <article
            key={stat.label}
            className="rounded-2xl border border-[#E8E6DC] bg-white p-5 shadow-[0_1px_2px_rgba(41,41,7,0.04)]"
          >
            <p className="text-[13px] font-semibold text-[#77796E]">{stat.label}</p>
            <p className="mt-3 font-bricolage text-[36px] font-bold leading-none text-[#292907]">
              {stat.value}
            </p>
            <p className="mt-2 text-[12px] text-[#A6A89B]">{stat.hint}</p>
          </article>
        ))}
      </div>

      <section className="rounded-2xl border border-[#E8E6DC] bg-white p-5 shadow-[0_1px_2px_rgba(41,41,7,0.04)] md:p-6">
        <div className="mb-4 flex items-center gap-2">
          <h3 className="font-bricolage text-lg font-bold text-[#292907]">Ready to Publish</h3>
          <span className="rounded-full bg-[#FAF9F3] px-2 py-0.5 text-[11px] font-bold text-[#556B3A]">
            {PUBLISH_READY.length} Items
          </span>
        </div>
        <div className="space-y-3">
          {PUBLISH_READY.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 rounded-xl border border-[#E8E6DC] bg-[#FAF9F3]/60 p-4 lg:flex-row lg:items-center"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold text-[#292907]">{item.title}</p>
                <p className="mt-1 text-[12px] text-[#A6A89B]">
                  <span className={`font-bold ${KIND_COLOR[item.kind]}`}>{item.kind}</span>
                  {" · "}
                  {item.author} · Reviewer {item.reviewer}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className="h-9 rounded-lg bg-[#152A21] px-3.5 text-[12px] font-bold text-white"
                >
                  Publish Now
                </button>
                <button
                  type="button"
                  disabled
                  className="h-9 rounded-lg border border-[#E8E6DC] bg-white px-3.5 text-[12px] font-semibold text-[#C9CCBB]"
                >
                  Schedule
                </button>
                <button
                  type="button"
                  disabled
                  className="h-9 rounded-lg border border-[#E8E6DC] bg-white px-3.5 text-[12px] font-semibold text-[#C9CCBB]"
                >
                  Archive
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PublishListSection title="Scheduled Publications" items={PUBLISH_SCHEDULED} />
      <PublishListSection title="Published Content" items={PUBLISH_LIVE} />
    </div>
  );
}

function PublishListSection({
  title,
  items,
}: {
  title: string;
  items: typeof PUBLISH_SCHEDULED;
}) {
  return (
    <section className="rounded-2xl border border-[#E8E6DC] bg-white p-5 shadow-[0_1px_2px_rgba(41,41,7,0.04)] md:p-6">
      <h3 className="mb-4 font-bricolage text-lg font-bold text-[#292907]">{title}</h3>
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-3 rounded-xl border border-[#E8E6DC] p-4 sm:flex-row sm:items-center"
          >
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-semibold text-[#292907]">{item.title}</p>
              <p className="mt-1 text-[12px] text-[#A6A89B]">{item.meta}</p>
            </div>
            <span
              className={
                item.statusTone === "scheduled"
                  ? "rounded-full bg-[#F3EEFF] px-3 py-1 text-[11px] font-bold text-[#8B5CF6]"
                  : "inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#22A06B]"
              }
            >
              {item.statusTone === "published" && (
                <span className="h-2 w-2 rounded-full bg-[#22A06B]" />
              )}
              {item.statusLabel}
            </span>
            <button
              type="button"
              disabled
              className="h-9 rounded-lg border border-[#E8E6DC] bg-white px-3.5 text-[12px] font-semibold text-[#C9CCBB] sm:ml-2"
            >
              Unpublish
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
