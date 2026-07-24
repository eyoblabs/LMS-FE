import { TopNav } from "@/components/dashboard/TopNav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
