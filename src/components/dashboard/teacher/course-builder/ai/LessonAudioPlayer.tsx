"use client";

import React, { useRef, useState } from "react";
import { Play, Pause, Download } from "lucide-react";

interface LessonAudioPlayerProps {
  audioUrl: string;
}

export function LessonAudioPlayer({ audioUrl }: LessonAudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="p-3 mb-3 bg-[#F4F6ED] rounded-xl border border-[#DCE4D0] flex items-center justify-between gap-3">
      <audio ref={audioRef} src={audioUrl} onEnded={() => setIsPlaying(false)} className="hidden" />
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={togglePlay}
          className="w-7 h-7 rounded-full bg-[#30402C] text-white flex items-center justify-center cursor-pointer shadow-xs hover:bg-[#42563A]"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
        </button>
        <div>
          <span className="text-xs font-bold text-[#30402C] block">Lesson Audio Narration</span>
          <span className="text-[10px] text-[#77796E]">Synthesized by AddisAI TTS</span>
        </div>
      </div>
      <a
        href={audioUrl}
        download="lesson_narration.wav"
        className="p-1 text-[#57743F] hover:text-[#30402C] rounded-lg hover:bg-white transition-colors cursor-pointer"
        title="Download Audio"
      >
        <Download className="w-3.5 h-3.5" />
      </a>
    </div>
  );
}
