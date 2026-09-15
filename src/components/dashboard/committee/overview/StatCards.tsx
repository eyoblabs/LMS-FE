import { COMMITTEE_STATS } from "../mock-data";

export function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {COMMITTEE_STATS.map((stat) => (
        <article
          key={stat.id}
          className="relative overflow-hidden rounded-2xl border border-[#E8E6DC] bg-white p-5 shadow-[0_1px_2px_rgba(41,41,7,0.04)]"
        >
          <div
            className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full opacity-70"
            style={{ background: `radial-gradient(circle at 30% 30%, ${stat.accent}, transparent 70%)` }}
            aria-hidden
          />
          <p className="text-[13px] font-semibold text-[#77796E]">{stat.label}</p>
          <p className="mt-3 font-bricolage text-[40px] font-bold leading-none tracking-tight text-[#292907]">
            {stat.value}
            <span className="text-[28px]">.</span>
          </p>
          <p className="mt-3 text-[12px] text-[#A6A89B]">{stat.hint}</p>
        </article>
      ))}
    </div>
  );
}
