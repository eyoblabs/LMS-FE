"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";

const subscribe = () => () => {};

export function AuthBackground() {
    const mounted = useSyncExternalStore(subscribe, () => true, () => false);

    if (!mounted) return null;

    return (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#f5f5f0] dark:bg-[#12160d]">
            {/* Subtle light rays */}
            <div className="absolute inset-0 z-0 opacity-30">
                <div className="absolute top-[-20%] left-[20%] h-[140%] w-[100px] rotate-35 bg-linear-to-b from-transparent via-[#d9a441]/20 to-transparent blur-2xl animate-ray-fade" />
                <div className="absolute top-[-20%] right-[30%] h-[140%] w-[150px] rotate-[-25deg] bg-linear-to-b from-transparent via-[#d9a441]/15 to-transparent blur-[50px] animate-ray-fade animation-delay-2000" />
            </div>

            {/* Faint Ethiopian crosses (Static) */}
            <div className="absolute inset-0 z-0 opacity-[0.03]">
                {/* Cross 1 - Top Left */}
                <Image
                    src="/icons/ethiopian-cross-bg.svg"
                    alt="Cross"
                    width={600}
                    height={600}
                    className="absolute left-[-10%] top-[-10%] w-[600px] h-[600px] -rotate-12"
                />

                {/* Cross 2 - Bottom Right */}
                <Image
                    src="/icons/ethiopian-cross-bg.svg"
                    alt="Cross"
                    width={800}
                    height={800}
                    className="absolute right-[-15%] bottom-[-20%] w-[800px] h-[800px] rotate-12"
                />
            </div>
        </div>
    );
}
