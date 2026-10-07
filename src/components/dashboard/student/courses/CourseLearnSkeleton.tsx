"use client";

import React from "react";

export function CourseLearnSkeleton() {
  return (
    <div className="space-y-6 pb-12" aria-busy="true">
      {/* Top Main Section: Video Canvas + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Video Canvas Skeleton */}
        <div className="lg:col-span-8 space-y-4">
          <div className="w-full aspect-video rounded-2xl bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-white/20 animate-pulse" />
          </div>
          <div className="space-y-2">
            <div className="h-6 w-3/4 rounded-lg bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
            <div className="h-4 w-1/3 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
          </div>
        </div>

        {/* Course Modules Sidebar Skeleton */}
        <div className="lg:col-span-4 rounded-2xl border border-[#E7E5DB] dark:border-[#2C3425] bg-white dark:bg-[#1C2218] p-4 space-y-3">
          <div className="h-5 w-1/2 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse mb-3" />
          {Array.from({ length: 5 }).map((_, idx) => (
            <div
              key={idx}
              className="h-12 w-full rounded-xl bg-[#E9E7DB]/60 dark:bg-[#242B1F]/60 animate-pulse"
            />
          ))}
        </div>
      </div>

      {/* Tabs Skeleton */}
      <div className="border-b border-[#E7E5DB] dark:border-[#2C3425] pb-2 flex gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-8 w-24 rounded-lg bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse"
          />
        ))}
      </div>

      {/* Panel Skeleton */}
      <div className="rounded-2xl border border-[#E7E5DB] dark:border-[#2C3425] bg-white dark:bg-[#1C2218] p-6 space-y-3">
        <div className="h-5 w-1/4 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
        <div className="h-4 w-full rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
        <div className="h-4 w-4/5 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
      </div>
    </div>
  );
}
