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

export function mapToDisplayCourse(c: PublicCourseItem, index: number, page: number): DisplayCourse {
  const fallbackImg = FALLBACK_THUMBNAILS[(page * 10 + index) % FALLBACK_THUMBNAILS.length];
  const priceDisplay = coursePriceText(c.price, c.isFree, c.currency);
  const durationDisplay = c.courseType === "short_term" ? "Short-Term Track" : "Full Semester";
  const lessonsCount = typeof c.lessonsCount === "number" ? c.lessonsCount : 0;

  const isFree = c.isFree !== undefined ? Boolean(c.isFree) : (!c.price || c.price === "Free" || Number(c.price) === 0);

  return {
    id: c.id,
    image: c.thumbnail && c.thumbnail.trim().length > 0 ? c.thumbnail : fallbackImg,
    duration: durationDisplay,
    lessons: lessonsCount === 1 ? "1 Lesson" : `${lessonsCount} Lessons`,
    title: c.title || "Orthodox Theological Study",
    price: priceDisplay,
    isFree,
    category: c.category || "theology",
    teacherName: c.teacherName || "Authorized Instructor",
  };
}
