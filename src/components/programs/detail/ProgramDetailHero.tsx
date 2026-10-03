"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProgramDetail } from "@/types/program";

interface ProgramDetailHeroProps {
  program: ProgramDetail;
  onEnroll: () => void;
  isEnrolled?: boolean;
}

export function ProgramDetailHero({
  program,
  onEnroll,
  isEnrolled = false,
}: ProgramDetailHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#242e1f] px-4 pb-14 pt-28 text-white md:pb-20 md:pt-36 dark:bg-[#151b12]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
        <Image src="/assets/bg--mask-group-1.png" alt="" fill className="object-cover" priority />
      </div>

      <div className="relative z-10 mx-auto max-w-[1290px]">
        <Link
          href="/programs"
          className="mb-8 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-white/80 transition-colors hover:border-[#d9a441] hover:text-[#d9a441]"
          aria-label="Back to programs"
        >
          <ChevronLeft className="h-5 w-5" />
        </Link>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Featured Image with Gold Border */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-4/3 w-full max-w-[480px] overflow-hidden rounded-3xl border-3 border-[#d9a441] shadow-2xl">
              <Image
                src={program.image}
                alt={program.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Right: Info & Pricing */}
          <div className="flex flex-col items-start lg:col-span-7">
            <div className="mb-2 text-xs font-semibold tracking-wider text-[#d9a441] uppercase">
              Program &gt; Program Details
            </div>

            <h1 className="mb-3 font-bricolage text-3xl font-bold leading-tight sm:text-4xl lg:text-[42px]">
              {program.title}
            </h1>

            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-[#c6cbba]">
              <div className="flex items-center text-[#d9a441]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="font-medium text-white">({program.reviewsCount || 200} reviews)</span>
              <span>·</span>
              <span>{(program.enrolledStudents || 30000).toLocaleString()}+ Students Enrolled</span>
            </div>

            {program.instructor && (
              <p className="mb-3 text-xs text-[#c6cbba]">
                A program by <span className="font-semibold text-white">{program.instructor}</span>
              </p>
            )}

            <p className="mb-6 max-w-2xl font-manrope text-sm leading-relaxed text-[#c6cbba] md:text-base">
              {program.description || program.overview}
            </p>

            <div className="mb-6 font-bricolage text-2xl font-bold text-white">
              {program.price ? `${program.price} ${program.currency || "Birr"}` : "Free Track"}
            </div>

            <Button
              type="button"
              onClick={onEnroll}
              className="h-12 w-full max-w-md cursor-pointer rounded-xl bg-[#d9a441] font-manrope text-sm font-bold tracking-wider text-[#1a2016] uppercase transition-all duration-300 hover:bg-[#e5b85e] hover:shadow-lg sm:w-auto sm:px-10"
            >
              {isEnrolled ? "CONTINUE LEARNING" : "GET ACCESS TO THIS COURSE"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
