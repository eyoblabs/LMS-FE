import type { HeroSlide } from "./slides";

export function SlideFace({ slide }: { slide: HeroSlide }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[26px]">
      <img
        src={slide.src}
        alt={slide.title}
        width={1280}
        height={717}
        className="h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#292907]/85 via-[#292907]/25 to-transparent"
        aria-hidden="true"
      />
      <div className="absolute bottom-5 left-5 right-5 text-[#fcfaf5] sm:bottom-6 sm:left-6 sm:right-6">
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