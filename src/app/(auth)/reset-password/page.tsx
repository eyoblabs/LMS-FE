"use client";

import { Suspense, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AuthBackground } from "@/components/AuthBackground";
import { useAuthStore } from "@/stores/authStore";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { Eye, EyeClosedIcon } from "lucide-react";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

function ResetPasswordContent() {
    const router = useRouter();
    const { t } = useI18n();
    const searchParams = useSearchParams();
    const emailFromParams = searchParams.get("email") ?? "";

    const { verifyPasswordResetOtp, confirmPasswordReset, isLoading: globalLoading } = useAuthStore();
    const [localLoading, setLocalLoading] = useState(false);
    const isLoading = globalLoading || localLoading;

    const [step, setStep] = useState<1 | 2>(1);
    const [resetToken, setResetToken] = useState("");
    const [email, setEmail] = useState(emailFromParams);
    const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);
    const hasMinLength = password.length >= 8;
    const showPasswordMismatch = confirmPassword.length > 0 && password !== confirmPassword;

    const handleOtpChange = (index: number, value: string) => {
        if (!/^\d*$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value.slice(-1);
        setOtp(newOtp);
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
            setOtp(pasted.split(""));
            inputRefs.current[5]?.focus();
        }
    };

    const validateEmailStep = (): boolean => {
        const newErrors: Record<string, string> = {};
        if (!email) newErrors.email = t("auth.resetPassword.emailRequired");
        const otpCode = otp.join("");
        if (otpCode.length !== 6) newErrors.otp = t("auth.resetPassword.otpIncomplete");
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validatePasswordStep = (): boolean => {
        const newErrors: Record<string, string> = {};
        if (!hasMinLength || !hasUppercase || !hasNumber || !hasSpecial) {
            newErrors.password = t("auth.resetPassword.passwordRequirements");
        }
        if (password !== confirmPassword) {
            newErrors.confirmPassword = t("auth.resetPassword.passwordsDontMatch");
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleVerifyCode = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateEmailStep()) return;
        setLocalLoading(true);
        try {
            const { resetToken: token } = await verifyPasswordResetOtp({
                email,
                otp: otp.join(""),
            });
            setResetToken(token);
            setStep(2);
            toast.success(t("auth.resetPassword.verifiedToast"));
        } catch (error: unknown) {
            const msg = error instanceof Error ? error.message : t("auth.resetPassword.invalidCodeToast");
            toast.error(msg);
        } finally {
            setLocalLoading(false);
        }
    };

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validatePasswordStep()) return;
        setLocalLoading(true);
        try {
            await confirmPasswordReset({
                resetToken,
                password,
                confirmPassword,
            });
            toast.success(t("auth.resetPassword.resetSuccessToast"));
            router.push("/login");
        } catch (error: unknown) {
            const msg = error instanceof Error ? error.message : t("auth.resetPassword.resetFailedToast");
            toast.error(msg);
        } finally {
            setLocalLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-[#f5f5f0] dark:bg-[#12160d] p-4 relative">
            <AuthBackground />
            <section className="mx-auto w-full max-w-120 overflow-hidden rounded-[17px] bg-white dark:bg-[#1e2318] border border-transparent dark:border-[#2a3624] shadow-lg relative z-10">
                <div className="flex flex-col overflow-y-auto bg-white dark:bg-[#1e2318] px-6 pb-10 pt-6 md:px-8 md:pb-8 md:pt-6">
                    <header className="mb-4.5 flex items-start justify-between">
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

                    <div className="flex flex-1 items-start">
                        <div className="w-full max-w-[432px]">
                            <div className="flex flex-col gap-6">
                                <header className="flex flex-col gap-2">
                                    <div className="flex items-center gap-2">
                                        <span
                                            className={cn(
                                                "flex h-7 w-7 items-center justify-center rounded-full font-bricolage text-xs font-semibold",
                                                step === 1 ? "bg-[#d9a441] text-[#292907]" : "bg-[#e9e9e0] dark:bg-[#2a3624] text-[#7a7a7a] dark:text-[#a0a597]"
                                            )}
                                        >
                                            1
                                        </span>
                                        <span
                                            className={cn(
                                                "flex h-7 w-7 items-center justify-center rounded-full font-bricolage text-xs font-semibold",
                                                step === 2 ? "bg-[#d9a441] text-[#292907]" : "bg-[#e9e9e0] dark:bg-[#2a3624] text-[#7a7a7a] dark:text-[#a0a597]"
                                            )}
                                        >
                                            2
                                        </span>
                                    </div>
                                    <h1 className="font-bricolage text-[32px] font-semibold leading-10 tracking-[-0.21px] text-black dark:text-[#ece9dd]">
                                        {step === 1 ? t("auth.resetPassword.verifyTitle") : t("auth.resetPassword.setTitle")}
                                    </h1>
                                    <p className="font-manrope text-base font-medium leading-6 tracking-[-0.19px] text-[#575757] dark:text-[#a0a597]">
                                        {step === 1 ? (
                                            <>
                                                {t("auth.resetPassword.verifySubtitlePrefix")}{" "}
                                                <span className="font-semibold text-[#292907] dark:text-[#ece9dd]">{email || t("auth.resetPassword.emailFallback")}</span>{t("auth.resetPassword.verifySubtitleSuffix")}
                                            </>
                                        ) : (
                                            t("auth.resetPassword.setSubtitle")
                                        )}
                                    </p>
                                </header>

                                {step === 1 ? (
                                    <form onSubmit={handleVerifyCode} className="flex flex-col gap-5">
                                        {!emailFromParams && (
                                            <div className="flex flex-col gap-1">
                                                <label htmlFor="reset-email" className="flex flex-col gap-1 rounded-lg border border-[#babab4] dark:border-[#333a2e] px-3 pb-3 pt-2 bg-transparent transition-colors focus-within:border-[#d9a441]">
                                                    <span className="font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907] dark:text-[#ece9dd]">
                                                        Email
                                                    </span>
                                                    <input
                                                        id="reset-email"
                                                        type="email"
                                                        autoComplete="email"
                                                        placeholder={t("auth.resetPassword.emailPlaceholder")}
                                                        disabled={isLoading}
                                                        value={email}
                                                        onChange={(e) => setEmail(e.target.value)}
                                                        className="h-auto border-0 bg-transparent p-0 font-manrope text-sm font-normal leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#ece9dd] placeholder:text-[#babab4] dark:placeholder:text-[#666d60] outline-none disabled:opacity-50"
                                                    />
                                                </label>
                                                {errors.email && <p className="px-1 text-xs text-red-500">{errors.email}</p>}
                                            </div>
                                        )}

                                        <div className="flex flex-col gap-3">
                                            <span className="font-manrope text-sm font-medium text-[#292907] dark:text-[#ece9dd]">{t("auth.resetPassword.resetCodeLabel")}</span>
                                            <div className="flex items-center justify-between gap-2" onPaste={handlePaste}>
                                                {otp.map((digit, index) => (
                                                    <input
                                                        key={index}
                                                        ref={(el) => { inputRefs.current[index] = el; }}
                                                        type="text"
                                                        inputMode="numeric"
                                                        maxLength={1}
                                                        value={digit}
                                                        disabled={isLoading}
                                                        onChange={(e) => handleOtpChange(index, e.target.value)}
                                                        onKeyDown={(e) => handleKeyDown(index, e)}
                                                        className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#babab4] dark:border-[#333a2e] bg-transparent text-center font-bricolage text-2xl font-semibold text-[#292907] dark:text-[#ece9dd] outline-none transition-colors focus:border-[#d9a441] focus:ring-2 focus:ring-[#d9a441]/20 disabled:opacity-50"
                                                        aria-label={t("auth.common.digitLabel", { n: index + 1 })}
                                                    />
                                                ))}
                                            </div>
                                            {errors.otp && <p className="px-1 text-xs text-red-500">{errors.otp}</p>}
                                        </div>

                                        <Button
                                            type="submit"
                                            disabled={isLoading}
                                            className="h-auto min-h-[53px] w-full rounded-[42px] bg-[#d9a441] px-4 py-[15px] font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-[#d9a441]/90 disabled:opacity-50 cursor-pointer"
                                        >
                                            {localLoading ? <Spinner className="mr-2" /> : "VERIFY CODE"}
                                        </Button>
                                    </form>
                                ) : (
                                    <form onSubmit={handleResetPassword} noValidate className="flex flex-col gap-5">
                                        <div className="flex flex-col gap-4">
                                            <label
                                                htmlFor="new-password"
                                                className={cn(
                                                    "flex flex-col justify-between min-h-[64px] rounded-lg border px-3 pb-2.5 pt-2 bg-transparent transition-colors",
                                                    errors.password
                                                        ? "border-red-500/80 focus-within:border-red-500"
                                                        : "border-[#babab4] dark:border-[#333a2e] focus-within:border-[#d9a441]"
                                                )}
                                            >
                                                <div className="flex items-center justify-between gap-2 h-[18px]">
                                                    <span className="shrink-0 font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907] dark:text-[#ece9dd]">
                                                        New Password
                                                    </span>
                                                    {errors.password && (
                                                        <span className="truncate text-right font-manrope text-[11px] font-medium text-red-500">
                                                            {errors.password}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <input
                                                        id="new-password"
                                                        type={showPassword ? "text" : "password"}
                                                        autoComplete="new-password"
                                                        placeholder="Enter new password"
                                                        disabled={isLoading}
                                                        value={password}
                                                        onChange={(e) => setPassword(e.target.value)}
                                                        className="h-auto flex-1 min-w-0 border-0 bg-transparent p-0 font-manrope text-sm font-normal leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#ece9dd] placeholder:text-[#babab4] dark:placeholder:text-[#666d60] outline-none disabled:opacity-50"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => setShowPassword(!showPassword)}
                                                        className="shrink-0 text-[#babab4] dark:text-[#666d60] hover:text-[#292907] dark:hover:text-[#ece9dd] transition-colors flex items-center justify-center p-1"
                                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                                    >
                                                        {showPassword ? (
                                                            <Eye className="w-5 h-5" />
                                                        ) : (
                                                            <EyeClosedIcon className="w-5 h-5" />
                                                        )}
                                                    </button>
                                                </div>
                                            </label>

                                            <label
                                                htmlFor="confirm-password"
                                                className={cn(
                                                    "flex flex-col justify-between min-h-[64px] rounded-lg border px-3 pb-2.5 pt-2 bg-transparent transition-colors",
                                                    (errors.confirmPassword || showPasswordMismatch)
                                                        ? "border-red-500/80 focus-within:border-red-500"
                                                        : "border-[#babab4] dark:border-[#333a2e] focus-within:border-[#d9a441]"
                                                )}
                                            >
                                                <div className="flex items-center justify-between gap-2 h-[18px]">
                                                    <span className="shrink-0 font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907] dark:text-[#ece9dd]">
                                                        Confirm New Password
                                                    </span>
                                                    {(errors.confirmPassword || showPasswordMismatch) && (
                                                        <span className="truncate text-right font-manrope text-[11px] font-medium text-red-500">
                                                            {errors.confirmPassword || "Mismatch"}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <input
                                                        id="confirm-password"
                                                        type={showConfirmPassword ? "text" : "password"}
                                                        autoComplete="new-password"
                                                        placeholder="Confirm new password"
                                                        disabled={isLoading}
                                                        value={confirmPassword}
                                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                                        className="h-auto flex-1 min-w-0 border-0 bg-transparent p-0 font-manrope text-sm font-normal leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#ece9dd] placeholder:text-[#babab4] dark:placeholder:text-[#666d60] outline-none disabled:opacity-50"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                        className="shrink-0 text-[#babab4] dark:text-[#666d60] hover:text-[#292907] dark:hover:text-[#ece9dd] transition-colors flex items-center justify-center p-1"
                                                        aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                                    >
                                                        {showConfirmPassword ? (
                                                            <Eye className="w-5 h-5" />
                                                        ) : (
                                                            <EyeClosedIcon className="w-5 h-5" />
                                                        )}
                                                    </button>
                                                </div>
                                            </label>
                                        </div>

                                        <div className="flex flex-wrap gap-x-4 gap-y-1 font-manrope text-[11px] font-medium text-[#7a7a7a] dark:text-[#a0a597]">
                                            <span className={hasUppercase ? 'text-green-600 dark:text-green-400' : ''}>• At least 1 uppercase letter</span>
                                            <span className={hasNumber ? 'text-green-600 dark:text-green-400' : ''}>• At least 1 number</span>
                                            <span className={hasSpecial ? 'text-green-600 dark:text-green-400' : ''}>• At least 1 special character</span>
                                            <span className={hasMinLength ? 'text-green-600 dark:text-green-400' : ''}>• Minimum 8 characters</span>
                                        </div>

                                        <Button
                                            type="submit"
                                            disabled={isLoading}
                                            className="h-auto min-h-[53px] w-full rounded-[42px] bg-[#d9a441] px-4 py-[15px] font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-[#d9a441]/90 disabled:opacity-50 cursor-pointer"
                                        >
                                            {localLoading ? <Spinner className="mr-2" /> : "RESET PASSWORD"}
                                        </Button>
                                    </form>
                                )}

                                <div className="inline-flex flex-wrap items-center gap-1">
                                    <span className="font-manrope text-center text-sm font-bold leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#a0a597]">
                                        {step === 2 ? "Didn't get a code?" : "Remember your password?"}
                                    </span>
                                    <Link
                                        href={step === 2 ? "/forgot-password" : "/login"}
                                        className="font-bricolage text-center text-sm font-normal leading-5 tracking-[-0.17px] text-[#d9a441] underline"
                                    >
                                        {step === 2 ? "Resend code" : "Sign In"}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default function ResetPasswordPage() {
    const { t } = useI18n();
    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center">{t("auth.common.loading")}</div>}>
            <ResetPasswordContent />
        </Suspense>
    );
}
