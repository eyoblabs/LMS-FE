"use client";

import { useState, useEffect } from "react";
import { Star, Edit3, MessageSquarePlus, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { RatingBreakdown } from "./RatingBreakdown";
import { CrossingReviewsMarquee } from "./CrossingReviewsMarquee";
import { WriteReviewModal } from "./WriteReviewModal";
import { useReviewStore } from "@/stores/useReviewStore";
import { useAuthStore } from "@/stores/authStore";

interface ProgramReviewsSectionProps {
  programId: string;
  isEnrolled?: boolean;
}

export function ProgramReviewsSection({
  programId,
  isEnrolled = false,
}: ProgramReviewsSectionProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const {
    reviews,
    userReview,
    averageRating,
    totalReviews,
    distribution,
    isLoading,
    fetchReviews,
    fetchUserReview,
  } = useReviewStore();

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (programId) {
      fetchReviews(programId, true);
      if (isAuthenticated) {
        fetchUserReview(programId, true);
      }
    }
  }, [programId, isAuthenticated, fetchReviews, fetchUserReview]);

  const handleReviewClick = () => {
    if (!isAuthenticated) {
      router.push(`/login?redirect=/programs/${programId}`);
      return;
    }
    setIsModalOpen(true);
  };

  return (
    <section className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-[#babab4] pb-4 dark:border-[#2a3624]">
        <div>
          <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
            Student Reviews of This Program
          </h2>
          <p className="font-manrope text-xs text-[#7A8272] dark:text-[#a0a597]">
            Insights and reflections from enrolled cohort members
          </p>
        </div>

        {isEnrolled ? (
          <Button
            type="button"
            onClick={handleReviewClick}
            className="cursor-pointer rounded-full bg-[#30402C] px-5 py-2 font-manrope text-xs font-bold text-white transition-all hover:bg-[#40572D] dark:bg-[#d9a441] dark:text-[#14180f] dark:hover:bg-[#e5b85e]"
          >
            {userReview ? <Edit3 className="mr-1.5 h-3.5 w-3.5" /> : <MessageSquarePlus className="mr-1.5 h-3.5 w-3.5" />}
            {userReview ? "Edit Your Review" : "Write a Review"}
          </Button>
        ) : (
          <div className="flex items-center gap-1.5 font-manrope text-xs font-semibold text-[#888A75] dark:text-[#9ea492]">
            <Lock className="h-3.5 w-3.5" />
            <span>Enroll in program to review</span>
          </div>
        )}
      </div>

      {/* Aggregate Rating Breakdown */}
      <RatingBreakdown
        averageRating={averageRating}
        totalReviews={totalReviews}
        distribution={distribution}
      />

      {/* Crossing Reviews Marquee with Hover-to-Pause */}
      {isLoading && reviews.length === 0 ? (
        <div className="flex h-32 items-center justify-center">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#d9a441] border-t-transparent" />
        </div>
      ) : reviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#babab4] p-8 text-center dark:border-[#2a3624]">
          <Star className="h-8 w-8 text-[#d9a441]" />
          <p className="mt-2 font-bricolage text-base font-bold text-[#292907] dark:text-[#ece9dd]">
            No cohort reviews yet
          </p>
          <p className="mt-1 font-manrope text-xs text-[#7A8272] dark:text-[#a0a597]">
            Be the first enrolled student to share feedback and guide future learners!
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-manrope text-[#7A8272] dark:text-[#a0a597]">
            <span className="font-bold uppercase tracking-wider text-[#292907] dark:text-[#ece9dd]">
              Cohort Reflections ({totalReviews})
            </span>
          </div>
          <CrossingReviewsMarquee reviews={reviews} />
        </div>
      )}

      {/* Write/Edit Review Modal */}
      <WriteReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        targetId={programId}
        isProgram={true}
        initialReview={userReview}
        onSuccess={() => fetchReviews(programId, true)}
      />
    </section>
  );
}
