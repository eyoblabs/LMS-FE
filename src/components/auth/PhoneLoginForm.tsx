"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { phoneLoginSchema, type PhoneLoginSchema } from "@/lib/form-validation";
import { useI18n } from "@/i18n";
import { useLastAuth } from "@/lib/auth/lastAuthMethod";
import { LastUsedBadge } from "@/components/auth/LastUsedBadge";
import { cn } from "@/lib/utils";

interface PhoneLoginFormProps {
  isLoading: boolean;
  onSubmit: (phone: string) => Promise<void>;
}

export function PhoneLoginForm({ isLoading, onSubmit }: PhoneLoginFormProps) {
  const { t } = useI18n();
  const { method: lastMethod, identifier: lastIdentifier } = useLastAuth();

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<PhoneLoginSchema>({
    resolver: zodResolver(phoneLoginSchema),
    mode: "onBlur",
    defaultValues: { phone: "" },
  });

  useEffect(() => {
    if (lastMethod === "phone" && lastIdentifier && !getValues("phone")) {
      // Strip leading country code if formatted as +251... so it fits the input
      const localPhone = lastIdentifier.replace(/^\+?251/, "");
      setValue("phone", localPhone, { shouldValidate: false });
    }
  }, [lastMethod, lastIdentifier, setValue, getValues]);

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleSubmit((d) => onSubmit(d.phone))} noValidate className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="login-phone"
              className="font-manrope text-xs font-bold uppercase tracking-wider text-[#292907] dark:text-[#ece9dd]"
            >
              {t("auth.common.phoneNumber")}
            </label>
            {errors.phone?.message && (
              <span className="font-manrope text-xs font-semibold text-red-500">
                {errors.phone.message}
              </span>
            )}
          </div>

          <div className="relative flex items-center">
            <div className="pointer-events-none absolute left-3.5 flex items-center gap-1.5 font-manrope text-sm font-semibold text-[#556B3A] dark:text-[#d9a441]">
              <Phone className="h-4 w-4" />
              <span>+251</span>
              <span className="text-[#babab4] dark:text-[#3a4435]">|</span>
            </div>
            <input
              id="login-phone"
              type="tel"
              autoComplete="tel"
              placeholder={t("auth.common.phonePlaceholder")}
              disabled={isLoading}
              className={cn(
                "h-12 w-full rounded-xl border bg-[#faf8f2]/60 pl-24 pr-4 font-manrope text-sm text-[#292907] placeholder:text-[#babab4] transition-all focus:border-[#D9A441] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D9A441]/20 dark:bg-[#1e2318] dark:text-[#ece9dd] dark:placeholder:text-[#666d60] dark:focus:border-[#D9A441] dark:focus:bg-[#151910] disabled:opacity-50",
                lastMethod === "phone"
                  ? "border-[#d9a441] ring-1 ring-[#d9a441]/25"
                  : "border-[#babab4]/80 dark:border-[#333a2e]"
              )}
              {...register("phone")}
            />
          </div>
        </div>

        <div className="relative w-full">
          <Button
            type="submit"
            disabled={isLoading}
            className="h-auto min-h-11 w-full cursor-pointer rounded-[42px] bg-[#d9a441] px-4 py-2 font-sans text-sm font-medium leading-5 text-[#292907] shadow-xs transition-colors hover:bg-[#d9a441]/90 disabled:opacity-50"
          >
            {isLoading ? <Spinner className="mr-2" /> : t("auth.phone.sendLoginCode")}
          </Button>
          {lastMethod === "phone" && (
            <LastUsedBadge className="absolute -top-2.5 right-4 z-10" />
          )}
        </div>
      </form>

      {/* Alternative Login Divider */}
      <div className="font-manrope text-center text-xs font-bold leading-normal tracking-[-0.17px] text-[#292907] dark:text-[#a0a597]">
        {t("auth.common.or")}
      </div>

      <div className="relative w-full">
        <Link
          href="/login"
          className={cn(
            "flex h-11 w-full items-center justify-center gap-2 rounded-[42px] border px-4 font-manrope text-sm font-medium leading-5 transition-all",
            lastMethod === "email"
              ? "border-[#d9a441] bg-[#d9a441]/[0.06] text-[#292907] dark:text-[#ece9dd] ring-1 ring-[#d9a441]/30 hover:bg-[#d9a441]/10"
              : "border-[#d1d5db] bg-white text-[#292907] hover:bg-gray-50 dark:border-[#333a2e] dark:bg-[#252e20] dark:text-[#ece9dd] dark:hover:bg-[#2a3624]"
          )}
        >
          <Mail className="h-5 w-5" />
          <span>{t("auth.common.continueWithEmail")}</span>
        </Link>
        {lastMethod === "email" && (
          <LastUsedBadge className="absolute -top-2.5 right-4 z-10" />
        )}
      </div>

      {/* Footer Switcher */}
      <div className="pt-2 text-center inline-flex flex-wrap items-center justify-center gap-1">
        <span className="font-manrope text-sm font-bold leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#a0a597]">
          {t("auth.common.newToGubaye")}
        </span>
        <Link
          href="/signup"
          className="font-bricolage text-sm font-normal leading-5 tracking-[-0.17px] text-[#d9a441] underline hover:underline"
        >
          {t("auth.common.createAccount")}
        </Link>
      </div>
    </div>
  );
}
