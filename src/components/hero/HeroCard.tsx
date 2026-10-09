"use client";

import { motion } from "framer-motion";
import type { HeroSlide } from "./slides";
import { CardAnimation, frontAnimate, backResting, cardPeelAnimate, hiddenAnimate } from "./cardAnimations";
import { SlideFace } from "./SlideFace";

interface HeroCardProps {
  slide: HeroSlide;
  index: number;
  total: number;
  currentIndex: number;
  prevIndex: number | null;
  offsetX: number;
  offsetY: number;
  shouldReduceMotion: boolean | null;
  onActivate: () => void;
}

export function HeroCard({
  slide,
  index,
  total,
  currentIndex,
  prevIndex,
  offsetX,
  offsetY,
  shouldReduceMotion,
  onActivate,
}: HeroCardProps) {
  const isFront = index === currentIndex;
  const isBack = index === (currentIndex + 1) % total;
  const isExiting = index === prevIndex;

  const activeAnimation: CardAnimation = isFront
    ? frontAnimate(offsetX, offsetY)
    : isExiting
      ? cardPeelAnimate(offsetX, offsetY)
      : isBack
        ? backResting()
        : hiddenAnimate();

  return (
    <motion.div
      onClick={() => {
        if (isBack) onActivate();
      }}
      className={`absolute right-0 top-0 overflow-hidden rounded-[26px] border border-[#dad6c8] bg-[#d6d9c7] shadow-[0_22px_50px_rgba(41,41,7,0.15)] dark:border-[#d9a441]/20 dark:bg-[#1e2014] ${
        isBack
          ? "h-[355px] w-[95%] cursor-pointer hover:shadow-2xl sm:h-[390px] sm:w-[96%] lg:h-[415px] lg:w-[97%]"
          : "h-[340px] w-[86%] sm:h-[375px] sm:w-[86%] lg:h-[395px] lg:w-[87%]"
      }`}
      initial={false}
      animate={activeAnimation}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.85,
        times: isExiting ? [0, 0.35, 0.7, 1] : undefined,
        ease: isExiting ? [0.25, 1, 0.5, 1] : [0.22, 1, 0.36, 1],
      }}
      style={{
        transformOrigin: "bottom left",
      }}
    >
      <SlideFace slide={slide} isBackFace={!isFront && !isExiting} />
    </motion.div>
  );
}