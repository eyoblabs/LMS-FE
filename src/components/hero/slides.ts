import type { TranslationKey } from "@/i18n";

export interface HeroSlide {
  id: string;
  src: string;
  videoSrc?: string;
  duration?: number;
  badge: string;
  title: string;
  desc: string;
}

interface HeroSlideBase {
  id: string;
  src: string;
  videoSrc?: string;
  duration?: number;
}

const heroSlideBases: HeroSlideBase[] = [
  {
    id: "liturgy",
    src: "/assets/image2.jpg",
    videoSrc: "/assets/hero-liturgy.mp4",
    duration: 10000,
  },
  {
    id: "classroom",
    src: "/assets/plans-hero.webp",
  },
  {
    id: "scripture",
    src: "/assets/scripture-hero-hd.jpg",
  },
  {
    id: "tradition",
    src: "/assets/elders-hero-hd.jpg",
  },
];

/** Builds the hero slides with translated badge/title/description text. */
export function getHeroSlides(t: (key: TranslationKey) => string): HeroSlide[] {
  return heroSlideBases.map((base) => ({
    ...base,
    badge: t(`landing.hero.slides.${base.id}Badge` as TranslationKey),
    title: t(`landing.hero.slides.${base.id}Title` as TranslationKey),
    desc: t(`landing.hero.slides.${base.id}Desc` as TranslationKey),
  }));
}

/** Autoplay delay between slides (ms). */
export const SLIDE_INTERVAL = 5200;

/** Front-card offset for the 3D rotation effect. */
export function getOffsets(isMobile: boolean) {
  return {
    offsetX: isMobile ? 24 : 48,
    offsetY: isMobile ? 135 : 160,
  };
}
