"use client";

import { usePathname } from "next/navigation";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import { TopNav } from "@/components/dashboard/student";
import BrandSplash from "@/components/ui/brand-splash";

const STUDENT_SHELL_ROLES = ["student", "admission"] as const;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isOwnPortal =
    pathname?.startsWith("/dashboard/teacher") ||
    pathname?.startsWith("/dashboard/committee");

  // Guard runs unconditionally (rules of hooks) but only gates the student shell.
  const { ready, allowed } = useRoleGuard(STUDENT_SHELL_ROLES);

  // Teacher / committee portals render their own shell.
  if (isOwnPortal) {
    return <>{children}</>;
  }

  // Never flash the student chrome for a role that's about to be bounced.
  if (!ready || !allowed) {
    return <BrandSplash />;
  }

  return (
    <div className="min-h-screen w-full bg-background transition-colors duration-300 text-foreground">
      <div className="sticky top-0 z-50">
        <TopNav />
      </div>
      <main className="p-6 md:p-8 pt-6">
        <div className="mx-auto max-w-[1400px]">
          {children}
        </div>
      </main>
    </div>
  );
}
