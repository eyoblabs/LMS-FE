"use client";

import { Star } from "lucide-react";
import { ReviewDistribution } from "@/types/review";

interface RatingBreakdownProps {
  averageRating: number;
  totalReviews: number;
  distribution: ReviewDistribution;
}

export function RatingBreakdown({
  averageRating,
  totalReviews,
  distribution,
}: RatingBreakdownProps) {
  const starsList: (1 | 2 | 3 | 4 | 5)[] = [5, 4, 3, 2, 1];

  return (
    <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#babab4] bg-[#faf8f2] p-6 sm:grid-cols-12 dark:border-[#2a3624] dark:bg-[#1e2318]">
      {/* Left: Score & Star Rating */}
      <div className="flex flex-col items-center justify-center text-center sm:col-span-5 sm:border-r sm:border-dashed sm:border-[#babab4] sm:pr-6 dark:sm:border-[#2a3624]">
        <div className="font-bricolage text-5xl font-extrabold text-[#292907] dark:text-[#ece9dd]">
          {totalReviews > 0 && averageRating ? averageRating.toFixed(1) : "0.0"}
        </div>
        <div className="my-2 flex items-center gap-1 text-[#d9a441]">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${
                totalReviews > 0 && averageRating && i <= Math.round(averageRating)
                  ? "fill-[#d9a441] text-[#d9a441]"
                  : "fill-transparent text-[#babab4] dark:text-[#404c35]"
              }`}
            />
          ))}
        </div>
        <p className="font-manrope text-xs font-semibold text-[#7A8272] dark:text-[#a0a597]">
          {totalReviews > 0
            ? `Based on ${totalReviews.toLocaleString()} ${totalReviews === 1 ? "review" : "reviews"}`
            : "No reviews yet"}
        </p>
      </div>

      {/* Right: Star Distribution Bars */}
      <div className="flex flex-col gap-2.5 sm:col-span-7">
        {starsList.map((star) => {
          const count = distribution[star] || 0;
          const percentage = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;

          return (
            <div key={star} className="flex items-center gap-3 text-xs font-manrope">
              <span className="w-12 text-right font-semibold text-[#292907] dark:text-[#ece9dd]">
                {star} star
              </span>
              <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-[#e8e5dc] dark:bg-[#2b3524]">
                <div
                  className="h-full rounded-full bg-[#d9a441] transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="w-9 text-right font-medium text-[#7A8272] dark:text-[#a0a597]">
                {percentage}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
