import { Card, CardContent } from "@/components/ui/card";

export function CourseDetailSkeleton() {
  return (
    <div className="w-full">
      {/* Hero skeleton */}
      <section className="mt-4 flex w-full items-center justify-center bg-[#faf8f2] px-4 py-16 md:px-6 lg:py-24 dark:bg-[#14180f]">
        <div className="grid w-full max-w-[1186px] grid-cols-1 items-stretch gap-10 md:grid-cols-[1fr_minmax(0,495px)] lg:gap-16">
          <div className="h-[300px] w-full animate-pulse rounded-2xl bg-[#ebe8de] dark:bg-[#252e20] sm:h-[400px] md:h-[487px]" />
          <div className="flex flex-col gap-6">
            <div className="h-4 w-32 animate-pulse rounded bg-[#ebe8de] dark:bg-[#252e20]" />
            <div className="h-10 w-3/4 animate-pulse rounded bg-[#ebe8de] dark:bg-[#252e20]" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-[#ebe8de] dark:bg-[#252e20]" />
            <div className="h-24 w-full animate-pulse rounded bg-[#ebe8de] dark:bg-[#252e20]" />
            <div className="h-14 w-full animate-pulse rounded-[40px] bg-[#ebe8de] dark:bg-[#252e20]" />
          </div>
        </div>
      </section>

      {/* Main & sidebar skeleton */}
      <section className="w-full bg-white py-16 dark:bg-[#14180f]">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 md:px-6 lg:flex-row lg:gap-[140px]">
          <div className="flex w-full max-w-[800px] flex-col gap-8">
            <div className="h-8 w-48 animate-pulse rounded bg-[#ebe8de] dark:bg-[#252e20]" />
            <div className="h-20 w-full animate-pulse rounded bg-[#ebe8de] dark:bg-[#252e20]" />
            <div className="h-8 w-48 animate-pulse rounded bg-[#ebe8de] dark:bg-[#252e20]" />
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-16 w-full animate-pulse rounded-2xl bg-[#ebe8de] dark:bg-[#252e20]" />
              ))}
            </div>
          </div>
          <Card className="h-[420px] w-full max-w-[340px] animate-pulse rounded-2xl border border-[#babab4] bg-[#faf8f2] shadow-none dark:border-[#2a3624] dark:bg-[#1e2318]">
            <CardContent className="h-full" />
          </Card>
        </div>
      </section>
    </div>
  );
}
