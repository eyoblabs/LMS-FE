"use client";

import { cn } from "@/lib/utils";

/**
 * 3D Marquee Component
 * Note: This component requires the 'motion/react' library to be installed.
 * For now, it displays a placeholder message.
 * 
 * Install with: npm install motion/react
 */
export const ThreeDMarquee = ({
  images,
  className,
}: {
  images: string[];
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "mx-auto block h-[600px] overflow-hidden rounded-2xl max-sm:h-100 bg-muted",
        className,
      )}
    >
      <div className="flex size-full items-center justify-center">
        <p className="text-center text-muted-foreground">
          3D Marquee component - requires &apos;motion/react&apos; library installation
        </p>
      </div>
    </div>
  );
};
