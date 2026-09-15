import { cn } from "@/lib/utils";
import type { MetricCard } from "../moderation-types";

const TONE: Record<NonNullable<MetricCard["tone"]>, string> = {
  default: "text-[#292907]",
  pending: "text-[#D9A441]",
  success: "text-[#22A06B]",
  danger: "text-[#E24B4A]",
  muted: "text-[#77796E]",
  warning: "text-[#E07A3D]",
};

const DOT: Partial<Record<NonNullable<MetricCard["tone"]>, string>> = {
  pending: "bg-[#D9A441]",
  success: "bg-[#22A06B]",
  danger: "bg-[#E24B4A]",
  warning: "bg-[#E07A3D]",
  muted: "bg-[#A6A89B]",
};

interface MetricCardsProps {
  items: MetricCard[];
  columns?: string;
}

export function MetricCards({ items, columns = "grid-cols-2 xl:grid-cols-4" }: MetricCardsProps) {
  return (
    <div className={cn("grid gap-4", columns)}>
      {items.map((item) => (
        <article
          key={item.id}
          className="rounded-2xl border border-[#E8E6DC] bg-white p-5 shadow-[0_1px_2px_rgba(41,41,7,0.04)]"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#A6A89B]">{item.label}</p>
          <p
            className={cn(
              "mt-3 font-bricolage text-[36px] font-bold leading-none tracking-tight",
              TONE[item.tone || "default"],
            )}
          >
            {Number.isInteger(item.value) ? item.value : item.value.toFixed(1)}
            {item.id === "rate" ? "%" : ""}
            {item.id === "time" ? " days" : ""}
          </p>
          {(item.hint || DOT[item.tone || "default"]) && (
            <p className="mt-2 flex items-center gap-1.5 text-[12px] text-[#A6A89B]">
              {DOT[item.tone || "default"] && (
                <span className={cn("h-2 w-2 rounded-full", DOT[item.tone || "default"])} />
              )}
              {item.hint}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}
