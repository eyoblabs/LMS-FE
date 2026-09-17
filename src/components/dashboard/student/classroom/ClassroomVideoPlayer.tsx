"use client";

import React, { useState } from "react";
import { Play, Pause, Star, Maximize2 } from "lucide-react";

export function ClassroomVideoPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  return (
    <div className="relative w-full aspect-video rounded-2xl bg-[#243322] dark:bg-[#162115] overflow-hidden flex flex-col justify-between p-4 sm:p-6 select-none shadow-md border border-[#374C34]">
      {/* Top Header Controls */}
      <div className="flex items-center justify-between z-10">
        <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-white/15 backdrop-blur-md text-white uppercase tracking-wider">
          Lesson 4
        </span>

        <button
          type="button"
          onClick={() => setIsSaved(!isSaved)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold backdrop-blur-md transition-colors cursor-pointer ${
            isSaved
              ? "bg-[#D9A441] text-[#1E2519]"
              : "bg-black/30 hover:bg-black/50 text-white border border-white/20"
          }`}
        >
          <Star className={`w-3.5 h-3.5 ${isSaved ? "fill-current" : ""}`} />
          <span>{isSaved ? "Saved" : "Save lesson"}</span>
        </button>
      </div>

      {/* Center Play/Pause Trigger */}
      <div className="self-center z-10">
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#D9A441] hover:bg-[#E7B557] text-[#1D2518] flex items-center justify-center shadow-2xl transition-transform hover:scale-105 cursor-pointer"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <Pause className="w-7 h-7 fill-current" />
          ) : (
            <Play className="w-7 h-7 fill-current ml-1" />
          )}
        </button>
      </div>

      {/* Bottom Video Controls Bar */}
      <div className="flex items-center gap-3 z-10 pt-2">
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="text-white hover:text-[#D9A441] transition-colors p-1"
        >
          {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
        </button>

        {/* Scrubber track */}
        <div className="flex-1 h-1.5 rounded-full bg-white/25 relative cursor-pointer group">
          <div className="h-full bg-[#D9A441] rounded-full w-[68%] transition-all" />
        </div>

        <span className="text-[11px] font-medium text-white/90 shrink-0 font-mono">
          12:38 / 18:50
        </span>

        <span className="text-[11px] font-bold text-white/80 hover:text-white px-1 cursor-pointer">
          1x
        </span>

        <button type="button" className="text-white/80 hover:text-white p-1" title="Fullscreen">
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
