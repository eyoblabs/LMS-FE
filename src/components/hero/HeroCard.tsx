import { motion } from "framer-motion";
import { heroSlides, type HeroSlide } from "./slides";
import { CardAnimation, frontAnimate, backResting, coinFlipAnimate, hiddenAnimate } from "./cardAnimations";
import { SlideFace } from "./SlideFace";

interface HeroCardProps {
  slide: HeroSlide;
  index: number;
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
  currentIndex,
  prevIndex,
  offsetX,
  offsetY,
  shouldReduceMotion,
  onActivate,
}: HeroCardProps) {
  const isFront = index === currentIndex;
  const isBack = index === (currentIndex + 1) % heroSlides.length;
  const isExiting = index === prevIndex;

  const activeAnimation: CardAnimation = isFront
    ? frontAnimate(offsetX, offsetY)
    : isExiting
      ? coinFlipAnimate(offsetX, offsetY)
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
        duration: shouldReduceMotion ? 0 : 0.7,
        times: isExiting ? [0, 0.3, 0.65, 1] : undefined,
        ease: isExiting ? [0.45, 0.05, 0.55, 0.95] : [0.22, 1, 0.36, 1],
      }}
      style={{
        transformStyle: "preserve-3d",
        transformOrigin: "center center",
      }}
    >
      <div
        className="absolute inset-0 [backface-visibility:hidden]"
        style={{ transform: "rotateY(0deg)" }}
      >
        <SlideFace slide={slide} />
      </div>
      <div
        className="absolute inset-0 [backface-visibility:hidden]"
        style={{ transform: "rotateY(180deg)" }}
      >
        <SlideFace slide={isExiting ? heroSlides[currentIndex] : slide} isBackFace={true} />
      </div>
    </motion.div>
  );
}