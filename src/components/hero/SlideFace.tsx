"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import type { HeroSlide } from "./slides";

interface SlideFaceProps {
  slide: HeroSlide;
  isBackFace?: boolean;
}

export function SlideFace({ slide, isBackFace }: SlideFaceProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !slide.videoSrc || isBackFace) return;

    try {
      video.currentTime = 0;
    } catch {
      // ignore
    }
    video.defaultMuted = true;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Handled silently if browser delays autoplay
      });
    }
  }, [slide.videoSrc, isBackFace]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[26px]">
      {slide.videoSrc && !isBackFace ? (
        <video
          ref={videoRef}
          poster={slide.src}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover object-center"
        >
          <source src={slide.videoSrc} type="video/mp4" />
        </video>
      ) : (
        <Image
          src={slide.src}
          alt={slide.title}
          width={1280}
          height={717}
          priority
          className="h-full w-full object-cover object-center"
        />
      )}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#292907]/85 via-[#292907]/25 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute bottom-5 left-5 right-5 text-[#fcfaf5] sm:bottom-6 sm:left-6 sm:right-6 pointer-events-none">
        <span className="inline-block rounded-full border border-[#d9a441]/40 bg-[#d9a441]/30 px-3 py-1 font-manrope text-[10px] font-bold uppercase tracking-[0.18em] text-[#f9e5a8] backdrop-blur-sm">
          {slide.badge}
        </span>
        <p className="mt-2 font-bricolage text-xl font-bold sm:text-2xl">
          {slide.title}
        </p>
        <p className="mt-0.5 font-manrope text-xs text-white/80 line-clamp-1">
          {slide.desc}
        </p>
      </div>
    </div>
  );
}