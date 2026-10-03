"use client";

import { Star } from "lucide-react";
import { ReviewItem } from "@/types/review";

interface CrossingReviewsMarqueeProps {
  reviews: ReviewItem[];
}

export function CrossingReviewsMarquee({ reviews }: CrossingReviewsMarqueeProps) {
  if (!reviews || reviews.length === 0) return null;

  // Ensure enough items for continuous looping
  const padded = reviews.length < 6 ? [...reviews, ...reviews, ...reviews] : [...reviews, ...reviews];
  const half = Math.ceil(padded.length / 2);
  const row1 = padded.slice(0, half);
  const row2 = padded.slice(half);

  const renderCard = (rev: ReviewItem, idx: number) => {
    const initials = (rev.studentName || "Student")
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    return (
      <div
        key={`${rev.id}-${idx}`}
        className="flex w-[320px] shrink-0 flex-col gap-2.5 rounded-2xl border border-[#babab4] bg-white p-4 shadow-xs transition-all duration-300 hover:border-[#d9a441] hover:shadow-md sm:w-[360px] dark:border-[#2a3624] dark:bg-[#1e2318] dark:hover:border-[#d9a441]"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#30402C] font-bricolage text-xs font-bold text-white dark:bg-[#40572D]">
              {initials}
            </div>
            <div>
              <p className="line-clamp-1 font-bricolage text-xs font-bold text-[#292907] dark:text-[#ece9dd]">
                {rev.studentName}
              </p>
              <p className="font-manrope text-[11px] text-[#7A8272] dark:text-[#9ea492]">
                {rev.studentRole || "Verified Student"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-0.5 text-[#d9a441]">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                className={`h-3.5 w-3.5 ${
                  i <= rev.rating ? "fill-[#d9a441]" : "fill-transparent text-[#babab4] dark:text-[#384330]"
                }`}
              />
            ))}
          </div>
        </div>
        <p className="line-clamp-2 font-sans text-xs leading-relaxed text-[#575757] dark:text-[#c9ccbb]">
          &ldquo;{rev.body || "A deeply enriching spiritual course."}&rdquo;
        </p>
      </div>
    );
  };

  return (
    <div className="relative w-full overflow-hidden py-4">
      {/* Side Fade Gradient Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#faf8f2] to-transparent dark:from-[#14180f]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#faf8f2] to-transparent dark:from-[#14180f]" />

      <div className="flex flex-col gap-4">
        {/* Row 1: Crossing Left -> Stops on hover */}
        <div className="group flex overflow-hidden">
          <div className="flex w-max gap-4 animate-[marquee-left_45s_linear_infinite] group-hover:[animation-play-state:paused] hover:[animation-play-state:paused]">
            {row1.map((rev, i) => renderCard(rev, i))}
            {row1.map((rev, i) => renderCard(rev, i + 100))}
          </div>
        </div>

        {/* Row 2: Crossing Right (Reverse) -> Stops on hover */}
        <div className="group flex overflow-hidden">
          <div className="flex w-max gap-4 animate-[marquee-right_45s_linear_infinite] group-hover:[animation-play-state:paused] hover:[animation-play-state:paused]">
            {row2.map((rev, i) => renderCard(rev, i))}
            {row2.map((rev, i) => renderCard(rev, i + 200))}
          </div>
        </div>
      </div>
    </div>
  );
}
