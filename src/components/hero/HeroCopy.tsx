import { motion } from "framer-motion";
import { Award, BookOpen, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";

const entrance = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

interface HeroCopyProps {
  shouldReduceMotion: boolean | null;
  onExplore: () => void;
  onPrograms: () => void;
}

export function HeroCopy({ shouldReduceMotion, onExplore, onPrograms }: HeroCopyProps) {
  return (
    <motion.div
      className="flex h-full flex-col justify-between items-start"
      initial={shouldReduceMotion ? false : "hidden"}
      animate="visible"
      variants={entrance}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex flex-col items-start">
        <h1
          className="max-w-[580px] pt-2 font-bricolage text-[42px] font-bold leading-[0.98] tracking-[-2.2px] text-[#292907] sm:text-[56px] lg:text-[68px] dark:text-[#f7f5ee]"
          data-testid="hero-heading"
        >
          A clear path into
          <span className="relative ml-2 inline-block text-[#c4902d] dark:text-[#e5b85e]">
            living wisdom.
            <span
              className="absolute -bottom-2 left-0 h-[3px] w-[calc(100%-5px)] rounded-full bg-[#d9a441]/60"
              aria-hidden="true"
            />
          </span>
        </h1>

        <p
          className="mt-10 max-w-[500px] font-manrope text-[17px] leading-7 text-[#5d5e3d] sm:text-[19px] dark:text-[#c5c3ab]"
          data-testid="hero-description"
        >
          Gubaye brings Orthodox learning into one steady rhythm: guided courses,
          trusted teachers, live conversation, and a record of how far you have come.
        </p>

        <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <HeroCta label="EXPLORE COURSES" onClick={onExplore} data-testid="hero-cta" />
          <HeroCta
            label="SEE THE PROGRAMMES"
            onClick={onPrograms}
            data-testid="hero-programs-cta"
          />
        </div>
      </div>

      <div className="mt-12 flex w-full flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#dcd8ca] pt-5 font-manrope text-[11px] font-semibold uppercase tracking-[0.11em] text-[#77785e] lg:mt-auto lg:pb-1.5 dark:border-[#d9a441]/15 dark:text-[#c5c3ab]">
        <span className="inline-flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-[#b48425] dark:text-[#e5b85e]" strokeWidth={1.7} />
          Structured study
        </span>
        <span className="inline-flex items-center gap-2">
          <Radio className="h-4 w-4 text-[#b48425] dark:text-[#e5b85e]" strokeWidth={1.7} />
          Live teachers
        </span>
        <span className="inline-flex items-center gap-2">
          <Award className="h-4 w-4 text-[#b48425] dark:text-[#e5b85e]" strokeWidth={1.7} />
          Earn your record
        </span>
      </div>
    </motion.div>
  );
}

interface HeroCtaProps {
  label: string;
  onClick: () => void;
  "data-testid"?: string;
}

function HeroCta({ label, onClick, "data-testid": testId }: HeroCtaProps) {
  return (
    <Button
      type="button"
      data-testid={testId}
      onClick={onClick}
      className="group relative flex h-[54px] cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-[50px] border border-[#282906] bg-[#282906] pl-6 pr-1.5 font-sans text-[13px] font-bold tracking-[0.06em] text-white transition-colors duration-500 hover:text-[#282906] dark:border-[#e5b85e] dark:bg-[#D9A441] dark:text-[#1a1a06] dark:hover:text-white"
    >
      <span className="pointer-events-none absolute inset-y-[5px] right-[6px] w-[41px] rounded-full bg-[#fcfaf5] transition-[width] duration-700 ease-in-out group-hover:w-[calc(100%-12px)] dark:bg-[#1a1a06]" />
      <span className="relative z-10">{label}</span>
      <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full">
        <img src="/icons/icon-14.svg" alt="" width={40} height={40} className="block" />
      </span>
    </Button>
  );
}