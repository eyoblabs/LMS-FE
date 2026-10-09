"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useI18n } from "@/i18n";

interface AuthCardHeaderProps {
  title: string;
  subtitle: string;
  onBack?: () => void;
  showBack?: boolean;
}

export function AuthCardHeader({
  title,
  subtitle,
  onBack,
  showBack = false,
}: AuthCardHeaderProps) {
  const { t } = useI18n();
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <Link href="/" className="inline-flex transition-transform hover:scale-105">
          <Image
            src="/assets/logo.png"
            alt="Gubaye"
            width={48}
            height={48}
            className="h-12 w-12 rounded-full bg-[#282906] shadow-xs cursor-pointer"
            priority
          />
        </Link>

        {showBack && (
          <button
            type="button"
            onClick={onBack}
            className="flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-manrope text-xs font-semibold text-[#7A8272] transition-colors hover:bg-[#faf8f2] hover:text-[#292907] dark:text-[#a0a597] dark:hover:bg-[#20271b] dark:hover:text-[#ece9dd]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t("auth.common.back")}</span>
          </button>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <h1 className="font-bricolage text-2xl font-bold tracking-tight text-[#292907] sm:text-3xl dark:text-[#ece9dd]">
          {title}
        </h1>
        <p className="font-manrope text-sm leading-relaxed text-[#7A8272] dark:text-[#a0a597]">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
