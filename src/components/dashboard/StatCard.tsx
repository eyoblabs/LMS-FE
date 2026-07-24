import { cn } from "@/lib/utils";
import Image from "next/image";

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  icon,
  className,
}: StatCardProps) {
  return (
    <div className={cn("group relative flex h-[140px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-[0_2px_8px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-brand-gold/30", className)}>
      <div className="flex w-full items-start justify-between h-full relative z-10">
        <div className="flex flex-col gap-2">
          <p className="w-24 text-[13px] font-bold leading-tight text-muted-foreground uppercase tracking-wide group-hover:text-brand-gold transition-colors">{title}</p>
          <h3 className="font-bricolage text-4xl font-extrabold tracking-tight text-foreground mt-2">
            {value}
          </h3>
        </div>
        
        {icon && (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F5F5F5] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
            <Image src={icon} alt="" width={24} height={24} className="opacity-80" />
          </div>
        )}
      </div>
      
      {/* Subtle shine effect on hover */}
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-full z-0" />
    </div>
  );
}
