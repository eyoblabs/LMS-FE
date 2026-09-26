"use client";

import React, { useEffect } from "react";
import { useAdminAuditLogsStore } from "@/stores/admin/useAdminAuditLogsStore";
import { AuditLogsSubViewSkeleton } from "./AuditLogsSubViewSkeleton";
import { AllActivitiesView } from "./AllActivitiesView";
import { SecurityLogsView } from "./SecurityLogsView";
import { LoginHistoryView } from "./LoginHistoryView";
import { PublishingLogsView } from "./PublishingLogsView";

interface Props {
  subItem: string;
}

export function AdminAuditLogsView({ subItem }: Props) {
  const { activities, securityEvents, loginHistory, publishingLogs, isLoading, fetchAuditData } =
    useAdminAuditLogsStore();

  const currentTab = subItem || "all-activities";

  useEffect(() => {
    fetchAuditData(currentTab);
  }, [currentTab, fetchAuditData]);

  if (isLoading) {
    return <AuditLogsSubViewSkeleton />;
  }

  if (currentTab === "security-logs") {
    return <SecurityLogsView events={securityEvents} />;
  }
  if (currentTab === "login-history") {
    return <LoginHistoryView history={loginHistory} />;
  }
  if (currentTab === "publishing-logs") {
    return <PublishingLogsView logs={publishingLogs} />;
  }

  return <AllActivitiesView activities={activities} />;
}
