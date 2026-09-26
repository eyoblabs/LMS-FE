"use client";

import React, { useEffect } from "react";
import { useAdminWorkflowStore } from "@/stores/admin/useAdminWorkflowStore";
import { WorkflowSubViewSkeleton } from "./WorkflowSubViewSkeleton";
import { TeacherSubmissionsView } from "./TeacherSubmissionsView";
import { GemgamiAssignmentsView } from "./GemgamiAssignmentsView";
import { ApprovalGatesView } from "./ApprovalGatesView";
import { PublicationQueueView } from "./PublicationQueueView";
import { StudentNotificationWorkflowView } from "./StudentNotificationWorkflowView";

interface Props {
  subItem: string;
}

export function AdminWorkflowView({ subItem }: Props) {
  const {
    workflows,
    reviewers,
    notifications,
    isLoading,
    fetchWorkflowData,
    advanceWorkflowStage,
  } = useAdminWorkflowStore();

  const currentTab = subItem || "teacher-submission";

  useEffect(() => {
    fetchWorkflowData(currentTab);
  }, [currentTab, fetchWorkflowData]);

  if (isLoading) {
    return <WorkflowSubViewSkeleton />;
  }

  if (currentTab === "gemgami-assignment") {
    return <GemgamiAssignmentsView reviewers={reviewers} />;
  }
  if (currentTab === "approval") {
    return <ApprovalGatesView workflows={workflows} onAdvance={advanceWorkflowStage} />;
  }
  if (currentTab === "publication") {
    return <PublicationQueueView workflows={workflows} />;
  }
  if (currentTab === "student-notification") {
    return <StudentNotificationWorkflowView notifications={notifications} />;
  }

  return <TeacherSubmissionsView workflows={workflows} />;
}
