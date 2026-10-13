"use client";

import React, { use, useEffect, useState } from "react";
import { useGemgamiReviewStore } from "@/stores/gemgami/useGemgamiReviewStore";
import { ReviewWorkspaceSkeleton } from "@/components/dashboard/gemgami/review/ReviewWorkspaceSkeleton";
import { ReviewWorkspaceHeader } from "@/components/dashboard/gemgami/review/ReviewWorkspaceHeader";
import { ContentInspector } from "@/components/dashboard/gemgami/review/ContentInspector";
import { DoctrinalChecklist } from "@/components/dashboard/gemgami/review/DoctrinalChecklist";
import { DigitalSignatureBadge } from "@/components/dashboard/gemgami/review/DigitalSignatureBadge";
import { ReviewDecisionModal } from "@/components/dashboard/gemgami/review/ReviewDecisionModal";

export default function GemgamiReviewDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { item, isLoading, fetchReviewItem } = useGemgamiReviewStore();
  const [decisionModal, setDecisionModal] = useState<{
    open: boolean;
    mode: "approve" | "reject";
  }>({ open: false, mode: "approve" });

  useEffect(() => {
    if (id) {
      fetchReviewItem(id);
    }
  }, [id, fetchReviewItem]);

  if (isLoading || !item) {
    return <ReviewWorkspaceSkeleton />;
  }

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Header Toolbar */}
      <ReviewWorkspaceHeader
        onOpenDecision={(mode) => setDecisionModal({ open: true, mode })}
      />

      {/* 2. Main Inspection & Audit Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left: Content Inspector Tabs */}
        <div className="lg:col-span-2 space-y-6">
          <ContentInspector />
        </div>

        {/* Right: Signature Seal + Doctrinal Checklist */}
        <div className="lg:col-span-1 space-y-6">
          {item.status === "approved" && (
            <DigitalSignatureBadge
              signature={item.digitalSignature}
              reviewerName={item.reviewerName}
              reviewedAt={item.createdAt}
            />
          )}

          <DoctrinalChecklist />
        </div>
      </div>

      {/* 3. Decision Confirmation Modal */}
      <ReviewDecisionModal
        isOpen={decisionModal.open}
        mode={decisionModal.mode}
        onClose={() => setDecisionModal((prev) => ({ ...prev, open: false }))}
        onSuccess={() => {
          fetchReviewItem(id);
        }}
      />
    </div>
  );
}
