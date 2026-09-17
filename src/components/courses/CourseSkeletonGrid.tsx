import { Card, CardContent } from "@/components/ui/card";

export function CourseSkeletonGrid() {
  return (
    <div className="grid w-full gap-8 md:grid-cols-2 xl:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((sk) => (
        <Card
          key={`skeleton-${sk}`}
          className="overflow-hidden rounded-2xl border-0 bg-white pt-1.5 shadow-none"
        >
          <CardContent className="flex flex-col items-center gap-4 px-0 pb-6">
            <div className="h-[302px] w-[calc(100%-16px)] animate-pulse rounded-2xl bg-[#ebe8de]" />
            <div className="flex w-full flex-col gap-6 px-6">
              <div className="flex items-center justify-between">
                <div className="h-4 w-24 animate-pulse rounded bg-[#ebe8de]" />
                <div className="h-4 w-20 animate-pulse rounded bg-[#ebe8de]" />
                <div className="h-5 w-24 animate-pulse rounded-full bg-[#ebe8de]" />
              </div>
              <div className="h-8 w-3/4 animate-pulse rounded bg-[#ebe8de]" />
              <div className="h-8 w-20 animate-pulse rounded bg-[#ebe8de]" />
              <div className="h-12 w-full animate-pulse rounded-[50px] bg-[#ebe8de]" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
