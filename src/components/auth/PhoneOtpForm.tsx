"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { phoneOtpSchema, type PhoneOtpSchema } from "@/lib/form-validation";
import { useI18n } from "@/i18n";

interface PhoneOtpFormProps {
  isLoading: boolean;
  otpCountdown: number;
  isSignup: boolean;
  onVerify: (data: PhoneOtpSchema) => Promise<void>;
  onResend: () => Promise<void>;
  onChangePhone: () => void;
}

export function PhoneOtpForm({
  isLoading,
  otpCountdown,
  isSignup,
  onVerify,
  onResend,
  onChangePhone,
}: PhoneOtpFormProps) {
  const { t } = useI18n();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PhoneOtpSchema>({
    resolver: zodResolver(phoneOtpSchema),
    mode: "onBlur",
    defaultValues: { otp: "" },
  });

  return (
    <form onSubmit={handleSubmit(onVerify)} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label
            htmlFor="otp"
            className="font-manrope text-xs font-bold uppercase tracking-wider text-[#292907] dark:text-[#ece9dd]"
          >
            {t("auth.common.verificationCode")}
          </label>
          {errors.otp?.message && (
            <span className="font-manrope text-xs font-semibold text-red-500">
              {errors.otp.message}
            </span>
          )}
        </div>

        <input
          id="otp"
          type="text"
          inputMode="numeric"
          maxLength={6}
          placeholder="000000"
          disabled={isLoading}
          className="h-14 w-full rounded-xl border border-[#babab4]/80 bg-[#faf8f2]/60 text-center font-mono text-2xl font-bold tracking-[0.35em] text-[#292907] transition-all focus:border-[#D9A441] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D9A441]/20 dark:border-[#333a2e] dark:bg-[#1e2318] dark:text-[#ece9dd] dark:focus:border-[#D9A441] dark:focus:bg-[#151910] disabled:opacity-50"
          {...register("otp")}
        />
      </div>

      <div className="flex items-center justify-between font-manrope text-xs">
        <button
          type="button"
          disabled={otpCountdown > 0}
          onClick={onResend}
          className="cursor-pointer font-semibold text-[#D9A441] hover:underline disabled:cursor-not-allowed disabled:text-[#babab4] dark:disabled:text-[#666d60]"
        >
          {otpCountdown > 0 ? t("auth.common.resendCodeIn", { n: otpCountdown }) : t("auth.common.resendCode")}
        </button>

        <button
          type="button"
          disabled={isLoading}
          onClick={onChangePhone}
          className="flex cursor-pointer items-center gap-1 font-medium text-[#7A8272] transition-colors hover:text-[#292907] dark:text-[#a0a597] dark:hover:text-[#ece9dd]"
        >
          <ArrowLeft className="h-3 w-3" />
          <span>{t("auth.phone.changePhone")}</span>
        </button>
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className="h-12 w-full cursor-pointer rounded-xl bg-[#D9A441] font-manrope text-sm font-bold text-[#14180f] shadow-xs transition-all hover:bg-[#e5b85e] hover:shadow-md disabled:opacity-50"
      >
        {isLoading ? (
          <Spinner className="mr-2" />
        ) : isSignup ? (
          t("auth.phone.createAccountContinue")
        ) : (
          t("auth.phone.verifySignIn")
        )}
      </Button>
    </form>
  );
}
