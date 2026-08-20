"use client";

import { useRoleGuard } from "@/hooks/useRoleGuard";
import BrandSplash from "@/components/ui/brand-splash";

const ADMIN_DASHBOARD_ROLES = ["admin"] as const;

export default function AdminPage() {
  const { ready, allowed } = useRoleGuard(ADMIN_DASHBOARD_ROLES);

  if (!ready || !allowed) {
    return <BrandSplash />;
  }

  return <div>Admin dashboard (under construction)</div>;
}
