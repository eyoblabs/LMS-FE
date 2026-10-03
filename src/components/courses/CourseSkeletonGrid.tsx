import { Card, CardContent } from "@/components/ui/card";

export function CourseSkeletonGrid({ count = 8 }: { count?: number }) {
  const items = Array.from({ length: count }, (_, i) => i + 1);

  return (
    <div className="grid w-full gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((sk) => (
        <Card
          key={`skeleton-${sk}`}
          className="overflow-hidden rounded-2xl border border-[#ebe8de] bg-white p-3 shadow-xs dark:border-[#2a3624] dark:bg-[#1e2318]"
        >
          <CardContent className="flex flex-col gap-3 p-0">
            <div className="h-[175px] w-full animate-pulse rounded-xl bg-[#ebe8de] dark:bg-[#252c1e]" />
            <div className="flex flex-col gap-3 px-1 pb-1">
              <div className="flex items-center justify-between">
                <div className="h-3.5 w-20 animate-pulse rounded bg-[#ebe8de] dark:bg-[#252c1e]" />
                <div className="h-3.5 w-16 animate-pulse rounded bg-[#ebe8de] dark:bg-[#252c1e]" />
                <div className="h-4 w-14 animate-pulse rounded-full bg-[#ebe8de] dark:bg-[#252c1e]" />
              </div>
              <div className="h-10 w-full animate-pulse rounded bg-[#ebe8de] dark:bg-[#252c1e]" />
              <div className="h-5 w-16 animate-pulse rounded bg-[#ebe8de] dark:bg-[#252c1e]" />
              <div className="h-10 w-full animate-pulse rounded-[40px] bg-[#ebe8de] dark:bg-[#252c1e]" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
