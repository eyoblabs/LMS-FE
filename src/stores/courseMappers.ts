import type { DisplayCourse, PublicCourseItem } from '@/types/course';

export const FALLBACK_THUMBNAILS = [
  "/assets/image-10.png",
  "/assets/image-11.png",
  "/assets/image-12.png",
  "/assets/image-13.png",
  "/assets/image-14.png",
  "/assets/image-15.png",
];

const CURRENCY_SYMBOLS: Record<string, string> = { ETB: "Br", USD: "$" };

export function coursePriceText(
  price: number | string | undefined,
  isFree: boolean | undefined,
  currency?: string
): string {
  if (isFree || !price || Number(price) === 0) return "Free";
  const symbol = CURRENCY_SYMBOLS[currency || "ETB"] ?? `${currency || "ETB"} `;
  return `${symbol}${price}`;
}

export function formatCourseDuration(seconds?: number, courseType?: string): string {
  if (typeof seconds === "number" && seconds > 0) {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.round((seconds % 3600) / 60);
    if (hours > 0 && mins > 0) return `${hours}h ${mins}m`;
    if (hours > 0) return `${hours}h`;
    if (mins > 0) return `${mins}m`;
  }
  return courseType === "short_term" ? "Short track" : "Self-paced";
}

export function mapToDisplayCourse(c: PublicCourseItem, index: number, page: number): DisplayCourse {
  const fallbackImg = FALLBACK_THUMBNAILS[(page * 10 + index) % FALLBACK_THUMBNAILS.length];
  const priceDisplay = coursePriceText(c.price, c.isFree, c.currency);
  const durationDisplay = formatCourseDuration(c.durationSeconds, c.courseType);
  const lessonsCount = typeof c.lessonsCount === "number" ? c.lessonsCount : 0;
  const hasRating =
    typeof c.averageRating === "number" &&
    c.averageRating > 0 &&
    typeof c.reviewCount === "number" &&
    c.reviewCount > 0;

  const isFree = c.isFree !== undefined ? Boolean(c.isFree) : (!c.price || c.price === "Free" || Number(c.price) === 0);

  return {
    id: c.id,
    image: c.thumbnail && c.thumbnail.trim().length > 0 ? c.thumbnail : fallbackImg,
    duration: durationDisplay,
    lessons: lessonsCount === 1 ? "1 lesson" : `${lessonsCount} lessons`,
    title: c.title || "Orthodox Theological Study",
    price: priceDisplay,
    isFree,
    category: c.category || "theology",
    teacherName: c.teacherName || "Authorized Instructor",
    rating: hasRating ? (c.averageRating as number).toFixed(1) : undefined,
    reviewCount: c.reviewCount ?? 0,
  };
}

