"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AuthBackground } from "@/components/AuthBackground";
import { useAuthStore } from "@/stores/authStore";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { useI18n } from "@/i18n";

function VerifyEmailForm() {
    const router = useRouter();
    const { t } = useI18n();
    const searchParams = useSearchParams();
    const emailFromParams = searchParams.get("email") ?? "";

    const {
        verifyOtp,
        resendOtp,
        isLoading,
        otpCountdown,
        startCountdown,
    } = useAuthStore();

    const [email, setEmail] = useState(emailFromParams);
    const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
    const [isVerifying, setIsVerifying] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const maskEmail = (e: string) => {
        const [local, domain] = e.split("@");
        if (!local || !domain) return e;
        if (local.length <= 2) return `${local[0]}***@${domain}`;
        return `${local[0]}${"*".repeat(local.length - 2)}${local[local.length - 1]}@${domain}`;
    };

    // Start countdown on mount
    useEffect(() => {
        if (otpCountdown === 0) {
            startCountdown(60);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleOtpChange = (index: number, value: string) => {
        if (!/^\d*$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value.slice(-1);
        setOtp(newOtp);

        // Auto-advance to next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
        if (pasted.length === 6) {
            const newOtp = pasted.split("");
            setOtp(newOtp);
            inputRefs.current[5]?.focus();
        }
    };

    const handleVerify = async () => {
        const otpCode = otp.join("");
        if (otpCode.length !== 6 || !email) {
            toast.error(t("auth.verifyEmail.invalidInput"));
            return;
        }
        setIsVerifying(true);
        try {
            await verifyOtp(email, otpCode);
            await useAuthStore.getState().fetchCurrentUser();
            toast.success(t("auth.verifyEmail.verifiedToast"));
            const currentUser = useAuthStore.getState().user;
            const onboardingComplete = currentUser?.isOnboardingComplete ?? false;
            router.push(onboardingComplete ? "/dashboard" : "/onboarding");
        } catch (error: unknown) {
            const err = error as { response?: { data?: { error?: string } }; message?: string };
            const msg = err?.response?.data?.error || err?.message || t("auth.verifyEmail.verifyFailed");
            toast.error(msg);
        } finally {
            setIsVerifying(false);
        }
    };

    const handleResend = async () => {
        if (!email) {
            toast.error(t("auth.verifyEmail.emailRequired"));
            return;
        }
        setIsResending(true);
        try {
            await resendOtp(email, "");
            toast.success(t("auth.verifyEmail.resentToast"));
            startCountdown(60);
        } catch (error: unknown) {
            const err = error as { response?: { data?: { error?: string } }; message?: string };
            const msg = err?.response?.data?.error || err?.message || t("auth.verifyEmail.resendFailed");
            toast.error(msg);
        } finally {
            setIsResending(false);
        }
    };

    const anyLoading = isLoading || isVerifying || isResending;

    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-[#f5f5f0] dark:bg-[#12160d] p-4 relative">
            <AuthBackground />
            <section className="mx-auto flex w-full max-w-[560px] items-center justify-center overflow-hidden rounded-[17px] bg-white dark:bg-[#1e2318] border border-transparent dark:border-[#2a3624] shadow-lg relative z-10">
                <div className="flex w-full flex-col overflow-y-auto bg-white dark:bg-[#1e2318] px-6 py-10 md:px-10 md:py-12 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
                    {/* Logo */}
                    <header className="mb-[18px] flex items-start justify-between">
                        <Link href="/">
                            <Image
                                src="/assets/logo.png"
                                alt={t("auth.common.logoAlt")}
                                width={48}
                                height={48}
                                className="rounded-full bg-[#282906]"
                                priority
                            />
                        </Link>
                    </header>

                    {/* Form Content */}
                    <div className="flex flex-1 items-center justify-center">
                        <div className="w-full max-w-[432px]">
                            <div className="flex flex-col gap-8">
                                {/* Heading */}
                                <header className="flex flex-col gap-2">
                                    <h1 className="font-bricolage text-[32px] font-semibold leading-10 tracking-[-0.21px] text-black dark:text-[#ece9dd]">
                                        {t("auth.verifyEmail.title")}
                                    </h1>
                                    <p className="font-manrope text-base font-medium leading-6 tracking-[-0.19px] text-[#575757] dark:text-[#a0a597]">
                                        {email
                                            ? <>{t("auth.verifyEmail.subtitlePrefix")} <span className="font-semibold text-[#292907] dark:text-[#ece9dd]">{maskEmail(email)}</span>{t("auth.verifyEmail.subtitleSuffix")}</>
                                            : t("auth.verifyEmail.subtitleGeneric")}
                                    </p>
                                </header>

                                <div className="flex flex-col gap-6">
                                    {/* Email Field (if not pre-filled) */}
                                    {!emailFromParams && (
                                        <label
                                            htmlFor="verify-email"
                                            className="flex flex-col gap-1 rounded-lg border border-[#babab4] dark:border-[#333a2e] px-3 pb-3 pt-2 bg-transparent"
                                        >
                                            <span className="font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907] dark:text-[#ece9dd]">
                                                Email
                                            </span>
                                            <input
                                                id="verify-email"
                                                type="email"
                                                autoComplete="email"
                                                placeholder="Enter your email"
                                                disabled={anyLoading}
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="h-auto border-0 bg-transparent p-0 font-manrope text-sm font-normal leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#ece9dd] placeholder:text-[#babab4] dark:placeholder:text-[#666d60] outline-none disabled:opacity-50"
                                            />
                                        </label>
                                    )}

                                    {/* OTP Inputs */}
                                    <div className="flex flex-col gap-3">
                                        <span className="font-manrope text-sm font-medium text-[#292907] dark:text-[#ece9dd]">
                                            Verification Code
                                        </span>
                                        <div className="flex items-center justify-between gap-2" onPaste={handlePaste}>
                                            {otp.map((digit, index) => (
                                                <input
                                                    key={index}
                                                    ref={(el) => { inputRefs.current[index] = el; }}
                                                    type="text"
                                                    inputMode="numeric"
                                                    maxLength={1}
                                                    value={digit}
                                                    disabled={anyLoading}
                                                    onChange={(e) => handleOtpChange(index, e.target.value)}
                                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                                    className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#babab4] dark:border-[#333a2e] bg-transparent text-center font-bricolage text-2xl font-semibold text-[#292907] dark:text-[#ece9dd] outline-none transition-colors focus:border-[#d9a441] focus:ring-2 focus:ring-[#d9a441]/20 disabled:opacity-50"
                                                    aria-label={`Digit ${index + 1}`}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    {/* Verify Button */}
                                    <Button
                                        type="button"
                                        disabled={anyLoading || otp.join("").length !== 6}
                                        onClick={handleVerify}
                                        className="h-auto min-h-[53px] w-full rounded-[42px] bg-[#d9a441] px-4 py-[15px] font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-[#d9a441]/90 disabled:opacity-50 cursor-pointer"
                                    >
                                        {isVerifying ? <Spinner className="mr-2" /> : "VERIFY EMAIL"}
                                    </Button>

                                    {/* Resend */}
                                    <div className="flex items-center justify-center gap-1">
                                        <span className="font-manrope text-sm font-medium text-[#575757] dark:text-[#a0a597]">
                                            Didn&apos;t receive the code?
                                        </span>
                                        <button
                                            type="button"
                                            disabled={anyLoading || otpCountdown > 0}
                                            onClick={handleResend}
                                            className="font-bricolage text-sm font-semibold text-[#d9a441] underline disabled:opacity-50 disabled:no-underline transition-opacity"
                                        >
                                            {otpCountdown > 0 ? `Resend in ${otpCountdown}s` : "Resend Code"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default function VerifyEmailPage() {
    return (
        <Suspense fallback={
            <main className="flex min-h-screen items-center justify-center bg-[#FAF8F2] dark:bg-[#12160d]">
                <Spinner />
            </main>
        }>
            <VerifyEmailForm />
        </Suspense>
    );
}
