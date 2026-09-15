"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import BrandSplash from "@/components/ui/brand-splash";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import {
  CommitteeSidebar,
  CommitteeTopbar,
  viewFromPathname,
} from "@/components/dashboard/committee";
import { ReviewDecisionActions } from "@/components/dashboard/committee/review-interface/ReviewDecisionActions";
import {
  AnalyticsRangeAction,
  AuditExportAction,
  NotificationsMarkReadAction,
} from "@/components/dashboard/committee/shared/TopbarActions";
import { COMMITTEE_PAGE_TITLES } from "@/components/dashboard/committee/review-mock-data";
import type { CommitteeView } from "@/components/dashboard/committee/types";

const COMMITTEE_PORTAL_ROLES = ["committee", "admin"] as const;

function topbarActions(view: CommitteeView) {
  if (view === "review-interface") return <ReviewDecisionActions />;
  if (view === "analytics") return <AnalyticsRangeAction />;
  if (view === "audit-trail") return <AuditExportAction />;
  if (view === "notifications") return <NotificationsMarkReadAction />;
  return undefined;
}

export default function CommitteeLayout({ children }: { children: React.ReactNode }) {
  const { ready, allowed } = useRoleGuard(COMMITTEE_PORTAL_ROLES);
  const pathname = usePathname();
  const currentView = viewFromPathname(pathname);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (!ready || !allowed) {
    return <BrandSplash />;
  }

  const title = COMMITTEE_PAGE_TITLES[currentView] || "Gemgami";

  return (
    <div className="min-h-screen bg-[#f8f7f0] text-[#292907]">
      {!isMobile && <CommitteeSidebar currentView={currentView} />}

      {isMobile && (
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent
            side="left"
            showCloseButton={false}
            className="w-[280px] max-w-[85vw] border-0 bg-[#152A21] p-0"
          >
            <CommitteeSidebar
              currentView={currentView}
              isMobile
              onNavigate={() => setMobileOpen(false)}
            />
          </SheetContent>
        </Sheet>
      )}

      <div className="min-h-screen md:ml-[248px]">
        <CommitteeTopbar
          title={title}
          showDate={currentView === "dashboard"}
          showSort={currentView === "review-queue"}
          actions={topbarActions(currentView)}
          onToggleMobileSidebar={() => setMobileOpen(true)}
        />
        <main className="px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}
