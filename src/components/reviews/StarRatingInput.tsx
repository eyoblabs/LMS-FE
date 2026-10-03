"use client";

import { useState } from "react";
import { Star } from "lucide-react";

interface StarRatingInputProps {
  value: number;
  onChange: (rating: number) => void;
  disabled?: boolean;
}

const RATING_LABELS = ["Select Rating", "1 - Poor", "2 - Fair", "3 - Good", "4 - Very Good", "5 - Excellent"];

export function StarRatingInput({ value, onChange, disabled = false }: StarRatingInputProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const activeRating = hovered ?? value;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= activeRating;
          return (
            <button
              key={star}
              type="button"
              disabled={disabled}
              onClick={() => onChange(star)}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer p-1 transition-transform duration-150 hover:scale-115 focus:outline-none disabled:cursor-not-allowed"
              aria-label={`Rate ${star} stars out of 5`}
            >
              <Star
                className={`h-7 w-7 transition-colors ${
                  isFilled
                    ? "fill-[#d9a441] text-[#d9a441]"
                    : "fill-transparent text-[#babab4] hover:text-[#d9a441] dark:text-[#404c35]"
                }`}
              />
            </button>
          );
        })}
      </div>
      <span className="font-manrope text-xs font-semibold text-[#888A75] dark:text-[#a0a597]">
        {RATING_LABELS[activeRating] || "Select your rating"}
      </span>
    </div>
  );
}
