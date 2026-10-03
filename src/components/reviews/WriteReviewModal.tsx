"use client";

import { useState } from "react";
import { X, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ModalPortal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { StarRatingInput } from "./StarRatingInput";
import { useReviewStore } from "@/stores/useReviewStore";
import { ReviewItem } from "@/types/review";

interface WriteReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetId: string;
  isProgram?: boolean;
  initialReview?: ReviewItem | null;
  onSuccess?: () => void;
}

export function WriteReviewModal(props: WriteReviewModalProps) {
  if (!props.isOpen) return null;
  return (
    <WriteReviewModalContent
      key={`${props.targetId}-${props.initialReview?.id ?? "new"}`}
      {...props}
    />
  );
}

function WriteReviewModalContent({
  onClose,
  targetId,
  isProgram = false,
  initialReview,
  onSuccess,
}: WriteReviewModalProps) {
  const [rating, setRating] = useState<number>(initialReview?.rating || 5);
  const [body, setBody] = useState<string>(initialReview?.body || "");
  const { submitReview, deleteReview, isSubmitting } = useReviewStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating < 1 || rating > 5) {
      toast.error("Please select a rating between 1 and 5 stars");
      return;
    }
    const res = await submitReview(targetId, { rating, body }, isProgram);
    if (res.success) {
      toast.success(initialReview ? "Review updated!" : "Review submitted!");
      onSuccess?.();
      onClose();
    } else {
      toast.error(res.error || "Failed to submit review");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete your review?")) return;
    const res = await deleteReview(targetId, isProgram);
    if (res.success) {
      toast.success("Review deleted successfully");
      onSuccess?.();
      onClose();
    } else {
      toast.error(res.error || "Failed to delete review");
    }
  };

  return (
    <ModalPortal onClose={onClose}>
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#babab4] bg-white p-6 shadow-xl dark:border-[#2a3624] dark:bg-[#182015]">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-bricolage text-xl font-bold text-[#292907] dark:text-[#ece9dd]">
            {initialReview ? "Edit Your Review" : "Write a Review"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg p-1 text-[#7A8272] hover:bg-[#faf8f2] hover:text-[#292907] dark:hover:bg-[#20271b] dark:hover:text-[#ece9dd]"
            aria-label="Close dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="font-manrope text-xs font-bold text-[#292907] dark:text-[#ece9dd]">
              Overall Rating
            </label>
            <StarRatingInput value={rating} onChange={setRating} disabled={isSubmitting} />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="font-manrope text-xs font-bold text-[#292907] dark:text-[#ece9dd]">
                Review Comments (Optional)
              </label>
              <span className="font-manrope text-[11px] text-[#888A75]">{body.length}/2000</span>
            </div>
            <Textarea
              value={body}
              onChange={(e) => setBody(e.target.value.slice(0, 2000))}
              placeholder="What did you think of the teaching, course structure, and spiritual depth?"
              rows={4}
              disabled={isSubmitting}
              className="resize-none rounded-xl border border-[#babab4] bg-[#faf8f2] font-sans text-sm text-[#292907] focus:border-[#d9a441] dark:border-[#2a3624] dark:bg-[#1e2318] dark:text-[#ece9dd]"
            />
          </div>

          <div className="mt-2 flex items-center justify-between gap-3">
            {initialReview ? (
              <Button
                type="button"
                variant="outline"
                onClick={handleDelete}
                disabled={isSubmitting}
                className="cursor-pointer border-red-200 text-red-600 hover:bg-red-50 dark:border-red-950 dark:hover:bg-red-950/30"
              >
                <Trash2 className="h-4 w-4" />
                <span>Delete</span>
              </Button>
            ) : <div />}

            <div className="flex items-center gap-3">
              <Button type="button" variant="ghost" onClick={onClose} disabled={isSubmitting} className="cursor-pointer">
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="cursor-pointer rounded-full bg-[#d9a441] px-6 font-manrope text-xs font-bold uppercase tracking-wider text-[#1a2016] hover:bg-[#e5b85e]"
              >
                {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : initialReview ? "Update Review" : "Submit Review"}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </ModalPortal>
  );
}
