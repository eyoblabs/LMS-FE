"use client";

import React from "react";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import BrandSplash from "@/components/ui/brand-splash";
import { AdminPortalShell } from "@/components/dashboard/admin";

const ADMIN_DASHBOARD_ROLES = ["admin"] as const;

export default function AdminSubSectionPage() {
  const { ready, allowed } = useRoleGuard(ADMIN_DASHBOARD_ROLES);

  if (!ready || !allowed) {
    return <BrandSplash className="min-h-screen" />;
  }

  return <AdminPortalShell />;
}
