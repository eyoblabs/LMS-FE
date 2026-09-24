export interface HeroSlide {
  id: string;
  src: string;
  videoSrc?: string;
  duration?: number;
  badge: string;
  title: string;
  desc: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "liturgy",
    src: "/assets/image2.jpg",
    videoSrc: "/assets/hero-liturgy.mp4",
    duration: 10000,
    badge: "Sacred Liturgy",
    title: "Voices of Living Faith.",
    desc: "Deep liturgical traditions, ecclesiastical chants, and church history.",
  },
  {
    id: "classroom",
    src: "/assets/plans-hero.webp",
    badge: "The Gubaye Classroom",
    title: "Learn together. Go deeper.",
    desc: "Guided Orthodox studies with community and trusted teachers.",
  },
  {
    id: "scripture",
    src: "/assets/scripture-hero-hd.jpg",
    badge: "Sacred Scripture",
    title: "Preserving Holy Heritage.",
    desc: "Authentic Orthodox biblical study, patristics, and spiritual formation.",
  },
  {
    id: "tradition",
    src: "/assets/elders-hero-hd.jpg",
    badge: "Ancient Wisdom",
    title: "Taught by the Elders.",
    desc: "Direct lineage of authentic teaching handed down across generations.",
  },
];

/** Autoplay delay between slides (ms). */
export const SLIDE_INTERVAL = 5200;

/** Front-card offset for the 3D rotation effect. */
export function getOffsets(isMobile: boolean) {
  return {
    offsetX: isMobile ? 24 : 48,
    offsetY: isMobile ? 135 : 160,
  };
}