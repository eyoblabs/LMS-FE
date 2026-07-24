import { Button } from "@/components/ui/button";
import Image from "next/image";
import { BookOpen } from "lucide-react";

export function CourseList() {
  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Active Programs */}
      <div className="flex-1 rounded-xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-bricolage text-lg font-bold">Active Programs</h2>
          <Button variant="ghost" size="sm" className="text-primary h-8 px-2">View All</Button>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center gap-4 rounded-xl border border-border p-4 bg-muted/20">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Image src="/icons/book-saved.svg" alt="" width={24} height={24} className="text-primary" />
            </div>
            <div className="flex flex-col flex-1 gap-1">
              <h3 className="font-semibold text-sm">Zema Bet Program</h3>
              <p className="text-xs text-muted-foreground">Level 1 • Fall 2026</p>
            </div>
            <Button size="sm">Continue</Button>
          </div>
        </div>
      </div>

      {/* Active Courses */}
      <div className="flex-1 rounded-xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-bricolage text-lg font-bold">Active Courses</h2>
          <Button variant="ghost" size="sm" className="text-primary h-8 px-2">View All</Button>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center gap-4 rounded-xl border border-border p-4 bg-muted/20">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
              <BookOpen className="h-6 w-6 text-secondary" />
            </div>
            <div className="flex flex-col flex-1 gap-1">
              <h3 className="font-semibold text-sm">Introduction to Dogma</h3>
              <div className="w-full h-1.5 bg-muted rounded-full mt-1">
                <div className="h-full bg-secondary rounded-full" style={{ width: '60%' }} />
              </div>
              <p className="text-[10px] text-muted-foreground mt-0.5">60% Complete</p>
            </div>
            <Button size="sm" variant="outline">Continue Course</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
