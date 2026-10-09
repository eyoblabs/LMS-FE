import { motion } from "framer-motion";
import { getOffsets, type HeroSlide } from "./slides";
import { HeroCard } from "./HeroCard";

interface HeroCardStackProps {
  slides: HeroSlide[];
  currentIndex: number;
  prevIndex: number | null;
  isMobile: boolean;
  shouldReduceMotion: boolean | null;
  onNext: () => void;
  onHoverChange: (hovered: boolean) => void;
}

export function HeroCardStack({
  slides,
  currentIndex,
  prevIndex,
  isMobile,
  shouldReduceMotion,
  onNext,
  onHoverChange,
}: HeroCardStackProps) {
  const { offsetX, offsetY } = getOffsets(isMobile);

  return (
    <motion.div
      className="relative mx-auto w-full max-w-150 lg:max-w-400"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        onMouseEnter={() => onHoverChange(true)}
        onMouseLeave={() => onHoverChange(false)}
        className="relative h-[510px] w-full sm:h-[550px] lg:h-[570px] [perspective:1400px]"
      >
        {slides.map((slide, index) => (
          <HeroCard
            key={slide.id}
            slide={slide}
            index={index}
            total={slides.length}
            currentIndex={currentIndex}
            prevIndex={prevIndex}
            offsetX={offsetX}
            offsetY={offsetY}
            shouldReduceMotion={shouldReduceMotion}
            onActivate={onNext}
          />
        ))}
      </div>
    </motion.div>
  );
}