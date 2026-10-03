"use client";

import { Star, CheckCircle, Edit3, Trash2 } from "lucide-react";
import { ReviewItem } from "@/types/review";

interface ReviewCardProps {
  review: ReviewItem;
  isOwnReview?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function ReviewCard({ review, isOwnReview = false, onEdit, onDelete }: ReviewCardProps) {
  const initials = (review.studentName || "Student")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const formattedDate = review.createdAt
    ? new Date(review.createdAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "Recent";

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#babab4] bg-white p-5 shadow-xs transition-shadow hover:shadow-sm dark:border-[#2a3624] dark:bg-[#182015]">
      {/* Header: User & Rating */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#30402C] font-bricolage text-sm font-bold text-white dark:bg-[#40572D]">
            {initials}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="font-bricolage text-sm font-bold text-[#292907] dark:text-[#ece9dd]">
                {review.studentName || "Verified Student"}
              </h4>
              <span title="Verified Enrolled Student">
                <CheckCircle className="h-3.5 w-3.5 text-[#30402C] dark:text-[#d9a441]" />
              </span>
            </div>
            <p className="font-manrope text-xs text-[#7A8272] dark:text-[#9ea492]">
              {review.studentRole || "Enrolled Student"} · {formattedDate}
            </p>
          </div>
        </div>

        {/* Stars */}
        <div className="flex items-center gap-0.5 text-[#d9a441]">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i <= review.rating ? "fill-[#d9a441]" : "fill-transparent text-[#babab4] dark:text-[#384330]"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Review Body */}
      {review.body && (
        <p className="font-sans text-sm leading-relaxed text-[#575757] dark:text-[#c9ccbb]">
          &ldquo;{review.body}&rdquo;
        </p>
      )}

      {/* Own Review Actions */}
      {isOwnReview && (
        <div className="mt-1 flex items-center justify-end gap-3 border-t border-dashed border-[#babab4] pt-2 text-xs font-manrope dark:border-[#2a3624]">
          {onEdit && (
            <button
              type="button"
              onClick={onEdit}
              className="flex cursor-pointer items-center gap-1 text-[#30402C] hover:underline dark:text-[#d9a441]"
            >
              <Edit3 className="h-3.5 w-3.5" />
              <span>Edit</span>
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="flex cursor-pointer items-center gap-1 text-red-600 hover:underline dark:text-red-400"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Delete</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
