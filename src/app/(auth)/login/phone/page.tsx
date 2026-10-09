"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ShieldAlert, Mail } from "lucide-react";
import { AuthBackground } from "@/components/AuthBackground";
import { useAuthStore } from "@/stores/authStore";
import { toast } from "sonner";
import { type PhoneOtpSchema } from "@/lib/form-validation";
import { Spinner } from "@/components/ui/spinner";
import { extractErrorMessage } from "@/lib/utils";
import { getHomePathForRole } from "@/lib/auth/roleRouting";
import { AuthCardHeader } from "@/components/auth/AuthCardHeader";
import { PhoneLoginForm } from "@/components/auth/PhoneLoginForm";
import { PhoneSignupForm } from "@/components/auth/PhoneSignupForm";
import { PhoneOtpForm } from "@/components/auth/PhoneOtpForm";
import { useI18n } from "@/i18n";

function PhoneLoginFormContainer() {
  const router = useRouter();
  const { t } = useI18n();
  const searchParams = useSearchParams();
  const isSignup = searchParams.get("from") === "signup";
  const { sendPhoneOtp, verifyPhoneOtp, isLoading: globalLoading, otpCountdown } = useAuthStore();
  const [localLoading, setLocalLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [phone, setPhone] = useState("");
  const [, setFullName] = useState("");
  const [suspensionError, setSuspensionError] = useState<string | null>(null);
  const isLoading = globalLoading || localLoading;

  const redirectToPostAuthRoute = (user = useAuthStore.getState().user) => {
    if (!user?.isOnboardingComplete) return router.replace("/onboarding");
    const next = new URLSearchParams(window.location.search).get("next");
    if (next && next.startsWith("/") && !next.startsWith("//")) return router.replace(next);
    router.replace(getHomePathForRole(user?.role));
  };

  const onSendOtp = async (phoneVal: string, nameVal?: string) => {
    setLocalLoading(true);
    setSuspensionError(null);
    try {
      await sendPhoneOtp(phoneVal, isSignup, nameVal);
      setPhone(phoneVal);
      if (nameVal) setFullName(nameVal);
      setOtpSent(true);
      toast.success(t("auth.phone.codeSentToast"));
    } catch (error: unknown) {
      const err = (error as { response?: { data?: Record<string, unknown> } })?.response?.data;
      const isSusp = err?.is_suspended || err?.code === "ACCOUNT_SUSPENDED" || JSON.stringify(err || {}).toLowerCase().includes("suspended");
      if (isSusp) setSuspensionError(t("auth.phone.suspendedMessage"));
      else toast.error(extractErrorMessage(error, t("auth.phone.sendFailed")));
    } finally {
      setLocalLoading(false);
    }
  };

  const onVerifyOtp = async (data: PhoneOtpSchema) => {
    setLocalLoading(true);
    try {
      await verifyPhoneOtp(phone, data.otp);
      await useAuthStore.getState().fetchCurrentUser();
      toast.success(isSignup ? t("auth.phone.accountCreatedToast") : t("auth.phone.welcomeBackToast"));
      redirectToPostAuthRoute(useAuthStore.getState().user);
    } catch (error: unknown) {
      toast.error(extractErrorMessage(error, t("auth.phone.verifyFailed")));
    } finally {
      setLocalLoading(false);
    }
  };

  const maskPhone = (p: string) => (p.length < 8 ? p : `${p.slice(0, 5)}****${p.slice(-2)}`);

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center bg-[#f8f7f0] p-4 sm:p-6 dark:bg-[#12160d]">
      <AuthBackground />
      <section className="relative z-10 w-full max-w-[490px] rounded-3xl border border-[#e5e3d8] bg-white/95 p-7 shadow-xl backdrop-blur-md transition-all sm:p-10 dark:border-[#2a3624] dark:bg-[#1a2016]/95">
        <div className="flex flex-col gap-7">
          <AuthCardHeader
            title={otpSent ? t("auth.phone.verifyTitle") : isSignup ? t("auth.phone.createTitle") : t("auth.phone.welcomeTitle")}
            subtitle={
              otpSent
                ? t("auth.phone.verifySubtitle", { phone: maskPhone(phone) })
                : isSignup
                  ? t("auth.phone.createSubtitle")
                  : t("auth.phone.welcomeSubtitle")
            }
            showBack={otpSent}
            onBack={() => setOtpSent(false)}
          />

          {suspensionError && (
            <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50/90 p-4 dark:border-red-950 dark:bg-red-950/30">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <div className="flex-1 text-xs text-red-800 dark:text-red-300">
                <p className="font-bold">{t("auth.common.suspendedTitle")}</p>
                <p className="mt-0.5">{suspensionError}</p>
                <a
                  href="mailto:supportgubaye@gmail.com"
                  className="mt-2 inline-flex items-center gap-1.5 font-bold text-red-700 underline dark:text-red-400"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {t("auth.common.contactSupport")}
                </a>
              </div>
            </div>
          )}

          {otpSent ? (
            <PhoneOtpForm
              isLoading={isLoading}
              otpCountdown={otpCountdown}
              isSignup={isSignup}
              onVerify={onVerifyOtp}
              onResend={() => onSendOtp(phone)}
              onChangePhone={() => setOtpSent(false)}
            />
          ) : isSignup ? (
            <PhoneSignupForm isLoading={isLoading} onSubmit={onSendOtp} />
          ) : (
            <PhoneLoginForm isLoading={isLoading} onSubmit={onSendOtp} />
          )}
        </div>
      </section>
    </main>
  );
}

export default function PhoneLoginPage() {
  return (
        <Suspense
          fallback={
            <main className="flex min-h-screen items-center justify-center bg-[#FAF8F2] dark:bg-[#12160d]">
              <Spinner />
            </main>
          }
        >
      <PhoneLoginFormContainer />
    </Suspense>
  );
}
