"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeClosedIcon, Phone, ShieldAlert, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthBackground } from "@/components/AuthBackground";
import { useAuthStore } from "@/stores/authStore";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginFormSchema, type LoginFormSchema } from "@/lib/form-validation";
import { Spinner } from "@/components/ui/spinner";
import { GoogleLogin } from "@react-oauth/google";
import { cn, extractErrorMessage } from "@/lib/utils";
import { getHomePathForRole } from "@/lib/auth/roleRouting";
import { useI18n } from "@/i18n";
import { useLastAuth } from "@/lib/auth/lastAuthMethod";
import { LastUsedBadge } from "@/components/auth/LastUsedBadge";

export default function LoginPage() {
    const router = useRouter();
    const { t } = useI18n();
    const { login, isLoading: globalLoading } = useAuthStore();
    const [localLoading, setLocalLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [suspensionError, setSuspensionError] = useState<string | null>(null);
    const isLoading = globalLoading || localLoading || isGoogleLoading;
    const googleBtnRef = useRef<HTMLDivElement>(null);

    const redirectToPostAuthRoute = (currentUser = useAuthStore.getState().user) => {
        // If onboarding isn't complete, finish it before entering a portal
        if (!currentUser?.isOnboardingComplete) {
            router.replace('/onboarding');
            return;
        }

        // Honor a ?next= redirect (set by the proxy when a protected route was visited first).
        // Only accept same-origin paths to avoid open redirects.
        const next = new URLSearchParams(window.location.search).get('next');
        if (next && next.startsWith('/') && !next.startsWith('//')) {
            router.replace(next);
            return;
        }

        // Otherwise route by role. A missing/unknown role goes to their home path,
        // which the dashboard guard re-checks — never blindly defaults to student.
        router.replace(getHomePathForRole(currentUser?.role));
    };

    const { method: lastMethod, identifier: lastIdentifier } = useLastAuth();

    const {
        register,
        handleSubmit,
        setValue,
        getValues,
        formState: { errors },
    } = useForm<LoginFormSchema>({
        resolver: zodResolver(loginFormSchema),
        mode: "onBlur",
        reValidateMode: "onBlur",
        defaultValues: {
            email: "",
            password: "",
        },
    });

    useEffect(() => {
        if (lastMethod === "email" && lastIdentifier && !getValues("email")) {
            setValue("email", lastIdentifier, { shouldValidate: false });
        }
    }, [lastMethod, lastIdentifier, setValue, getValues]);

    const onSubmit = async (data: LoginFormSchema) => {
        setLocalLoading(true);
        setSuspensionError(null);
        try {
            await login(data);
            await useAuthStore.getState().fetchCurrentUser();
            toast.success(t("auth.login.welcomeToast"));
            redirectToPostAuthRoute(useAuthStore.getState().user);
        } catch (error: unknown) {
            const errData = (error as { response?: { data?: Record<string, unknown> } })?.response?.data;
            const isSuspended =
                errData?.is_suspended === true ||
                errData?.code === 'ACCOUNT_SUSPENDED' ||
                (typeof errData?.error === 'object' && (errData.error as Record<string, unknown>)?.code === 'ACCOUNT_SUSPENDED') ||
                JSON.stringify(errData || {}).toLowerCase().includes('suspended');

            if (isSuspended) {
                setSuspensionError(t("auth.login.suspendedMessage"));
            } else {
                const msg = extractErrorMessage(error, t("auth.login.invalidCredentials"));
                toast.error(msg, { duration: 6000 });
            }
        } finally {
            setLocalLoading(false);
        }
    };

    const handleGoogleSuccess = async (credentialResponse: { credential?: string }) => {
        if (!credentialResponse.credential) return;
        setIsGoogleLoading(true);
        try {
            await useAuthStore.getState().loginWithGoogle(credentialResponse.credential);
            await useAuthStore.getState().fetchCurrentUser();
            toast.success(t("auth.login.googleSuccessToast"));
            redirectToPostAuthRoute(useAuthStore.getState().user);
        } catch (error: unknown) {
            const msg = extractErrorMessage(error, t("auth.login.googleFailed"));
            toast.error(msg);
        } finally {
            setIsGoogleLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-[#f5f5f0] dark:bg-[#12160d] p-4 relative">
            <AuthBackground />
            <section className="mx-auto grid w-full max-w-240 grid-cols-1 overflow-hidden rounded-[17px] bg-white dark:bg-[#1e2318] border border-transparent dark:border-[#2a3624] shadow-lg md:grid-cols-2 md:min-h-[638px] md:h-auto relative z-10">
                {/* Left Side — Form */}
                <div className="flex flex-col bg-white dark:bg-[#1e2318] px-6 pb-6 pt-4 md:px-4.5 md:pb-6 md:pt-4">
                    {/* Logo */}
                    <header className="mb-3 flex items-start justify-between">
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
                    <div className="flex flex-1 items-start">
                        <div className="w-full max-w-180">
                            <div className="flex flex-col gap-6">
                                {/* Heading */}
                                <header className="flex flex-col">
                                    <h1 className="font-bricolage text-[32px] font-semibold leading-10 tracking-[-0.21px] text-black dark:text-[#ece9dd]">
                                        {t("auth.login.title")}
                                    </h1>
                                    <p className="font-manrope text-lg font-medium leading-6 tracking-[-0.19px] text-black dark:text-[#a0a597]">
                                        {t("auth.login.subtitle")}
                                    </p>
                                </header>

                                {/* Suspension Banner */}
                                {suspensionError && (
                                    <div
                                        role="alert"
                                        aria-live="assertive"
                                        className="rounded-xl border border-red-200 bg-red-50/95 p-4 shadow-xs transition-all"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                                                <ShieldAlert className="h-5 w-5" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-bricolage text-sm font-bold text-red-950">
                                                    {t("auth.common.suspendedTitle")}
                                                </h3>
                                                <p className="mt-1 font-manrope text-xs leading-relaxed text-red-800">
                                                    {suspensionError}
                                                </p>
                                                <div className="mt-3 flex items-center gap-2">
                                                    <a
                                                        href="mailto:supportgubaye@gmail.com?subject=Gubaye%20Account%20Suspension%20Inquiry"
                                                        className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3.5 py-1.5 font-manrope text-xs font-semibold text-white shadow-xs hover:bg-red-700 transition-colors"
                                                    >
                                                        <Mail className="h-3.5 w-3.5" />
                                                        {t("auth.common.contactSupport")}
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Form */}
                                <div className="flex flex-col gap-4.25">
                                    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
                                        <div className="flex flex-col gap-2">
                                            <div className="flex flex-col gap-4">
                                                {/* Email Field */}
                                                <label
                                                    htmlFor="email"
                                                    className={cn(
                                                        "flex flex-col justify-between min-h-[64px] rounded-lg border px-3 pb-2.5 pt-2 bg-transparent transition-all",
                                                        errors.email
                                                            ? "border-red-500/80 focus-within:border-red-500"
                                                            : lastMethod === "email"
                                                            ? "border-[#d9a441] ring-1 ring-[#d9a441]/25 bg-[#d9a441]/[0.02] dark:bg-[#d9a441]/[0.04] focus-within:border-[#d9a441]"
                                                            : "border-[#babab4] dark:border-[#333a2e] focus-within:border-[#d9a441]"
                                                    )}
                                                >
                                                    <div className="flex items-center justify-between gap-2 h-[18px]">
                                                        <span className="shrink-0 font-manrope text-[12.8px] font-medium leading-4.25 tracking-[-0.13px] text-[#292907] dark:text-[#ece9dd]">
                                                            {t("auth.common.email")}
                                                        </span>
                                                        {errors.email?.message && (
                                                            <span className="truncate text-right font-manrope text-[11px] font-medium text-red-500">
                                                                {errors.email.message}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <input
                                                        id="email"
                                                        type="email"
                                                        autoComplete="email"
                                                        placeholder={t("auth.login.emailPlaceholder")}
                                                        disabled={isLoading}
                                                        className="h-auto border-0 bg-transparent p-0 font-manrope text-base font-normal leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#ece9dd] placeholder:text-[#babab4] dark:placeholder:text-[#666d60] outline-none disabled:opacity-50"
                                                        {...register("email", {
                                                            onChange: () => {
                                                                if (suspensionError) setSuspensionError(null);
                                                            },
                                                        })}
                                                    />
                                                </label>

                                                {/* Password Field */}
                                                <label
                                                    htmlFor="password"
                                                    className={cn(
                                                        "flex flex-col justify-between min-h-[64px] rounded-lg border px-3 pb-2.5 pt-2 bg-transparent transition-colors",
                                                        errors.password
                                                            ? "border-red-500/80 focus-within:border-red-500"
                                                            : "border-[#babab4] dark:border-[#333a2e] focus-within:border-[#d9a441]"
                                                    )}
                                                >
                                                    <div className="flex items-center justify-between gap-2 h-[18px]">
                                                        <span className="shrink-0 font-manrope text-[12.8px] font-medium leading-4.25 tracking-[-0.13px] text-[#292907] dark:text-[#ece9dd]">
                                                            {t("auth.common.password")}
                                                        </span>
                                                        {errors.password?.message && (
                                                            <span className="truncate text-right font-manrope text-[11px] font-medium text-red-500">
                                                                {errors.password.message}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            id="password"
                                                            type={showPassword ? "text" : "password"}
                                                            autoComplete="current-password"
                                                            placeholder={t("auth.login.passwordPlaceholder")}
                                                            disabled={isLoading}
                                                            className="h-auto flex-1 min-w-0 border-0 bg-transparent p-0 font-manrope text-base font-normal leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#ece9dd] placeholder:text-[#babab4] dark:placeholder:text-[#666d60] outline-none disabled:opacity-50"
                                                            {...register("password", {
                                                                onChange: () => {
                                                                    if (suspensionError) setSuspensionError(null);
                                                                },
                                                            })}
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => setShowPassword(!showPassword)}
                                                            className="shrink-0 text-[#babab4] dark:text-[#666d60] hover:text-[#292907] dark:hover:text-[#ece9dd] transition-colors flex items-center justify-center p-1"
                                                            aria-label={showPassword ? t("auth.common.hidePassword") : t("auth.common.showPassword")}
                                                        >
                                                            {showPassword ? (
                                                                <Eye className="w-5 h-5" />
                                                            ) : (
                                                                <EyeClosedIcon className="w-5 h-5" />
                                                            )}
                                                        </button>
                                                    </div>
                                                </label>
                                            </div>

                                            {/* Forgot Password */}
                                            <Link
                                                href="/forgot-password"
                                                className={cn(
                                                    "font-manrope text-[14.9px] font-medium leading-[21.3px] tracking-[-0.17px] text-[#d9a441] self-start hover:underline",
                                                    isLoading && "pointer-events-none opacity-50"
                                                )}
                                            >
                                                {t("auth.login.forgotPassword")}
                                            </Link>
                                        </div>

                                        {/* Buttons */}
                                        <div className="flex flex-col items-center gap-1">
                                            <div className="relative w-full">
                                                <Button
                                                    type="submit"
                                                    disabled={isLoading}
                                                    className="h-auto min-h-11 w-full rounded-[42px] bg-[#d9a441] px-4 py-2 font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-[#d9a441]/90 disabled:opacity-50 cursor-pointer"
                                                >
                                                    {localLoading ? <Spinner className="mr-2" /> : t("auth.login.submit")}
                                                </Button>
                                                {lastMethod === "email" && (
                                                    <LastUsedBadge className="absolute -top-2.5 right-4 z-10" />
                                                )}
                                            </div>

                                            <div className="font-manrope text-center text-xs font-bold leading-normal tracking-[-0.17px] text-[#292907] dark:text-[#a0a597] mt-2">
                                                {t("auth.common.or")}
                                            </div>

                                            <div className="relative mt-2 w-full">
                                                <Link
                                                    href="/login/phone"
                                                    className={cn(
                                                        "flex items-center justify-center gap-2 w-full h-11 rounded-[42px] border px-4 font-manrope text-sm font-medium leading-5 transition-all",
                                                        lastMethod === "phone"
                                                            ? "border-[#d9a441] bg-[#d9a441]/[0.06] text-[#292907] dark:text-[#ece9dd] ring-1 ring-[#d9a441]/30 hover:bg-[#d9a441]/10"
                                                            : "border-[#d1d5db] dark:border-[#333a2e] bg-white dark:bg-[#252e20] text-[#292907] dark:text-[#ece9dd] hover:bg-gray-50 dark:hover:bg-[#2a3624]",
                                                        isLoading && "pointer-events-none opacity-50"
                                                    )}
                                                >
                                                    <Phone className="h-5 w-5" />
                                                    <span>{t("auth.common.continueWithPhone")}</span>
                                                </Link>
                                                {lastMethod === "phone" && (
                                                    <LastUsedBadge className="absolute -top-2.5 right-4 z-10" />
                                                )}
                                            </div>

                                            <div className="relative mt-2 w-full">
                                                <button
                                                    type="button"
                                                    disabled={isLoading}
                                                    onClick={() => googleBtnRef.current?.querySelector<HTMLElement>('[role="button"]')?.click()}
                                                    className={cn(
                                                        "flex items-center justify-center gap-2 w-full h-11 rounded-[42px] border px-4 font-manrope text-sm font-medium leading-5 transition-all disabled:opacity-50 cursor-pointer",
                                                        lastMethod === "google"
                                                            ? "border-[#d9a441] bg-[#d9a441]/[0.06] text-[#292907] dark:text-[#ece9dd] ring-1 ring-[#d9a441]/30 hover:bg-[#d9a441]/10"
                                                            : "border-[#d1d5db] dark:border-[#333a2e] bg-white dark:bg-[#252e20] text-[#292907] dark:text-[#ece9dd] hover:bg-gray-50 dark:hover:bg-[#2a3624]"
                                                    )}
                                                >
                                                    {isGoogleLoading ? (
                                                        <Spinner className="mr-2" />
                                                    ) : (
                                                        <Image
                                                            src="/icons/google.svg"
                                                            alt={t("auth.common.googleAlt")}
                                                            width={20}
                                                            height={20}
                                                            className="h-5 w-5"
                                                        />
                                                    )}
                                                    <span>{t("auth.common.continueWithGoogle")}</span>
                                                </button>
                                                {lastMethod === "google" && (
                                                    <LastUsedBadge className="absolute -top-2.5 right-4 z-10" />
                                                )}
                                                <div ref={googleBtnRef} className="absolute inset-0 opacity-0 pointer-events-none overflow-hidden">
                                                    <GoogleLogin
                                                        onSuccess={handleGoogleSuccess}
                                                        onError={() => toast.error(t("auth.login.googleFailed"))}
                                                        theme="outline"
                                                        size="large"
                                                        shape="pill"
                                                        text="continue_with"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </form>

                                    {/* Sign Up Link */}
                                    <div className="inline-flex flex-wrap items-center gap-1">
                                        <span className="font-manrope text-center text-sm font-bold leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#a0a597]">
                                            {t("auth.common.newToGubaye")}
                                        </span>
                                        <Link
                                            href="/signup"
                                            className={cn(
                                                "font-bricolage text-center text-sm font-normal leading-5 tracking-[-0.17px] text-[#d9a441] underline",
                                                isLoading && "pointer-events-none opacity-50"
                                            )}
                                        >
                                            {t("auth.common.createAccount")}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side — Image */}
                <aside className="relative hidden md:block">
                    <Image
                        src="/assets/login-lms-image.png"
                        alt={t("auth.login.heroAlt")}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                        priority
                    />
                    <button
                        type="button"
                        aria-label={t("auth.common.close")}
                        onClick={() => router.push("/")}
                        className="absolute right-5.5 top-6 flex h-10.75 w-10.75 items-center justify-center rounded-full bg-[#faf8f2] dark:bg-[#252e20] transition-transform hover:scale-105"
                    >
                        <Image
                            src="/icons/close.svg"
                            alt={t("auth.common.close")}
                            width={20}
                            height={20}
                        />
                    </button>
                </aside>
            </section>
        </main>
    );
}