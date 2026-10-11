"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeClosedIcon, Phone } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AuthBackground } from "@/components/AuthBackground";
import { useAuthStore } from "@/stores/authStore";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupFormSchema, type SignupFormSchema } from "@/lib/form-validation";
import { Spinner } from "@/components/ui/spinner";
import { GoogleLogin } from "@react-oauth/google";
import { cn, extractErrorMessage, normalizeEthiopianPhone } from "@/lib/utils";
import { useI18n } from "@/i18n";
import { useLastAuth } from "@/lib/auth/lastAuthMethod";
import { LastUsedBadge } from "@/components/auth/LastUsedBadge";

export default function SignUpPage() {
    const router = useRouter();
    const { t } = useI18n();
    const { register: registerUser, isLoading: globalLoading } = useAuthStore();
    const [localLoading, setLocalLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const isLoading = globalLoading || localLoading || isGoogleLoading;
    const googleBtnRef = useRef<HTMLDivElement>(null);

    const { method: lastMethod, identifier: lastIdentifier } = useLastAuth();

    const {
        register,
        handleSubmit,
        setValue,
        getValues,
        watch,
        formState: { errors },
    } = useForm<SignupFormSchema>({
        resolver: zodResolver(signupFormSchema),
        mode: "onBlur",
        reValidateMode: "onBlur",
        defaultValues: {
            fullName: "",
            email: "",
            phone: "",
            password: "",
            confirmPassword: "",
            agreedToTerms: false,
        },
    });

    useEffect(() => {
        if (lastMethod === "email" && lastIdentifier && !getValues("email")) {
            setValue("email", lastIdentifier, { shouldValidate: false });
        } else if (lastMethod === "phone" && lastIdentifier && !getValues("phone")) {
            setValue("phone", lastIdentifier, { shouldValidate: false });
        }
    }, [lastMethod, lastIdentifier, setValue, getValues]);

    const passwordValue = watch("password") || "";
    const confirmPasswordValue = watch("confirmPassword") || "";
    const showPasswordMismatch = Boolean(
        confirmPasswordValue.length > 0 &&
        passwordValue.length > 0 &&
        confirmPasswordValue.length >= passwordValue.length &&
        passwordValue !== confirmPasswordValue
    );
    const hasUppercase = /[A-Z]/.test(passwordValue);
    const hasNumber = /[0-9]/.test(passwordValue);
    const hasSpecial = /[^A-Za-z0-9]/.test(passwordValue);
    const hasMinLength = passwordValue.length >= 8;

    const onSubmit = async (data: SignupFormSchema) => {
        setLocalLoading(true);
        try {
            await registerUser({
                name: data.fullName,
                email: data.email,
                phone: data.phone ? normalizeEthiopianPhone(data.phone) : undefined,
                password: data.password,
            });
            toast.success(t("auth.signup.createdToast"));
            router.push(`/verify-email?email=${encodeURIComponent(data.email)}`);
        } catch (error: unknown) {
            const msg = extractErrorMessage(error, t("auth.signup.failedToast"));
            toast.error(msg, { duration: 6000 });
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
            toast.success(t("auth.signup.googleSuccessToast"));
            const currentUser = useAuthStore.getState().user;
            const onboardingComplete = currentUser?.isOnboardingComplete ?? false;
            router.push(onboardingComplete ? "/dashboard" : "/onboarding");
        } catch (error: unknown) {
            const msg = extractErrorMessage(error, t("auth.signup.googleFailed"));
            toast.error(msg);
        } finally {
            setIsGoogleLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-[#f5f5f0] dark:bg-[#12160d] p-4 relative">
            <AuthBackground />
            <section className="mx-auto grid w-full max-w-[960px] grid-cols-1 overflow-hidden rounded-[17px] bg-white dark:bg-[#1e2318] border border-transparent dark:border-[#2a3624] shadow-lg md:grid-cols-2 md:min-h-[638px] md:h-auto relative z-10">
                {/* Left Side — Form */}
                <div className="flex flex-col bg-white dark:bg-[#1e2318] px-6 pb-6 pt-4 md:px-[18px] md:pb-6 md:pt-4">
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
                        <div className="w-full max-w-[432px]">
                            <div className="flex flex-col gap-3">
                                {/* Heading */}
                                <header className="flex flex-col">
                                    <h1 className="font-bricolage text-[32px] font-semibold leading-10 tracking-[-0.21px] text-black dark:text-[#ece9dd]">
                                        {t("auth.signup.title")}
                                    </h1>
                                    <p className="font-manrope text-lg font-medium leading-6 tracking-[-0.19px] text-black dark:text-[#a0a597]">
                                        {t("auth.signup.subtitle")}
                                    </p>
                                </header>

                                {/* Form */}
                                <div className="flex flex-col gap-4">
                                    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {/* Full Name Field */}
                                            <div className="flex flex-col">
                                                <label
                                                    htmlFor="fullName"
                                                    className={cn(
                                                        "flex flex-col justify-between min-h-[58px] rounded-lg border px-3 pb-2 pt-1.5 bg-transparent transition-colors",
                                                        errors.fullName
                                                            ? "border-red-500/80 focus-within:border-red-500"
                                                            : "border-[#babab4] dark:border-[#333a2e] focus-within:border-[#d9a441]"
                                                    )}
                                                >
                                                    <div className="flex items-center justify-between gap-1 h-[17px]">
                                                        <span className="shrink-0 font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907] dark:text-[#ece9dd]">
                                                            {t("auth.common.fullName")}
                                                        </span>
                                                        {errors.fullName?.message && (
                                                            <span className="truncate text-right font-manrope text-[10px] text-red-500 font-medium">
                                                                {t("auth.common.required")}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <input
                                                        id="fullName"
                                                        type="text"
                                                        autoComplete="name"
                                                        placeholder="John Doe"
                                                        disabled={isLoading}
                                                        className="h-auto border-0 bg-transparent p-0 font-manrope text-base font-normal leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#ece9dd] placeholder:text-[#babab4] dark:placeholder:text-[#666d60] outline-none disabled:opacity-50"
                                                        {...register("fullName")}
                                                    />
                                                </label>
                                            </div>

                                            {/* Email Field */}
                                            <div className="flex flex-col">
                                                <label
                                                    htmlFor="email"
                                                    className={cn(
                                                        "flex flex-col justify-between min-h-[58px] rounded-lg border px-3 pb-2 pt-1.5 bg-transparent transition-all",
                                                        errors.email
                                                            ? "border-red-500/80 focus-within:border-red-500"
                                                            : lastMethod === "email"
                                                            ? "border-[#d9a441] ring-1 ring-[#d9a441]/25 bg-[#d9a441]/[0.02] dark:bg-[#d9a441]/[0.04] focus-within:border-[#d9a441]"
                                                            : "border-[#babab4] dark:border-[#333a2e] focus-within:border-[#d9a441]"
                                                    )}
                                                >
                                                    <div className="flex items-center justify-between gap-1 h-[17px]">
                                                        <span className="shrink-0 font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907] dark:text-[#ece9dd]">
                                                            {t("auth.common.email")}
                                                        </span>
                                                        {errors.email?.message && (
                                                            <span className="truncate text-right font-manrope text-[10px] text-red-500 font-medium">
                                                                {t("auth.common.invalidEmail")}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <input
                                                        id="email"
                                                        type="email"
                                                        autoComplete="email"
                                                        placeholder="John@example.com"
                                                        disabled={isLoading}
                                                        className="h-auto border-0 bg-transparent p-0 font-manrope text-base font-normal leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#ece9dd] placeholder:text-[#babab4] dark:placeholder:text-[#666d60] outline-none disabled:opacity-50"
                                                        {...register("email")}
                                                    />
                                                </label>
                                            </div>

                                            {/* Password Field */}
                                            <div className="flex flex-col">
                                                <label
                                                    htmlFor="password"
                                                    className={cn(
                                                        "flex flex-col justify-between min-h-[58px] rounded-lg border px-3 pb-2 pt-1.5 bg-transparent transition-colors",
                                                        errors.password
                                                            ? "border-red-500/80 focus-within:border-red-500"
                                                            : "border-[#babab4] dark:border-[#333a2e] focus-within:border-[#d9a441]"
                                                    )}
                                                >
                                                    <div className="flex items-center justify-between gap-1 h-[17px]">
                                                        <span className="shrink-0 font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907] dark:text-[#ece9dd]">
                                                            {t("auth.common.password")}
                                                        </span>
                                                        {errors.password?.message && (
                                                            <span className="truncate text-right font-manrope text-[10px] text-red-500 font-medium">
                                                                {t("auth.common.invalid")}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            id="password"
                                                            type={showPassword ? "text" : "password"}
                                                            autoComplete="new-password"
                                                            placeholder={t("auth.signup.passwordPlaceholder")}
                                                            disabled={isLoading}
                                                            className="h-auto flex-1 min-w-0 border-0 bg-transparent p-0 font-manrope text-base font-normal leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#ece9dd] placeholder:text-[#babab4] dark:placeholder:text-[#666d60] outline-none disabled:opacity-50"
                                                            {...register("password")}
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

                                            {/* Confirm Password Field */}
                                            <div className="flex flex-col">
                                                <label
                                                    htmlFor="confirmPassword"
                                                    className={cn(
                                                        "flex flex-col justify-between min-h-[58px] rounded-lg border px-3 pb-2 pt-1.5 bg-transparent transition-colors",
                                                        (errors.confirmPassword || showPasswordMismatch)
                                                            ? "border-red-500/80 focus-within:border-red-500"
                                                            : "border-[#babab4] dark:border-[#333a2e] focus-within:border-[#d9a441]"
                                                    )}
                                                >
                                                    <div className="flex items-center justify-between gap-1 h-[17px]">
                                                        <span className="shrink-0 font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907] dark:text-[#ece9dd]">
                                                            {t("auth.common.confirmPassword")}
                                                        </span>
                                                        {(errors.confirmPassword?.message || showPasswordMismatch) && (
                                                            <span className="truncate text-right font-manrope text-[10px] text-red-500 font-medium">
                                                                {t("auth.common.mismatch")}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            id="confirmPassword"
                                                            type={showConfirmPassword ? "text" : "password"}
                                                            autoComplete="new-password"
                                                            placeholder={t("auth.signup.passwordPlaceholder")}
                                                            disabled={isLoading}
                                                            className="h-auto flex-1 min-w-0 border-0 bg-transparent p-0 font-manrope text-base font-normal leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#ece9dd] placeholder:text-[#babab4] dark:placeholder:text-[#666d60] outline-none disabled:opacity-50"
                                                            {...register("confirmPassword")}
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                            className="shrink-0 text-[#babab4] dark:text-[#666d60] hover:text-[#292907] dark:hover:text-[#ece9dd] transition-colors flex items-center justify-center p-1"
                                                            aria-label={showConfirmPassword ? t("auth.common.hidePassword") : t("auth.common.showPassword")}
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
                                        </div>

                                        {/* Password Criteria */}
                                        <div className="flex flex-wrap gap-x-4 gap-y-1 font-manrope text-[11px] font-medium text-[#7a7a7a] dark:text-[#a0a597]">
                                            <span className={cn("transition-colors", hasUppercase && "text-green-600 dark:text-green-400")}>{t("auth.common.passwordRequirementUppercase")}</span>
                                            <span className={cn("transition-colors", hasNumber && "text-green-600 dark:text-green-400")}>{t("auth.common.passwordRequirementNumber")}</span>
                                            <span className={cn("transition-colors", hasSpecial && "text-green-600 dark:text-green-400")}>{t("auth.common.passwordRequirementSpecial")}</span>
                                            <span className={cn("transition-colors", hasMinLength && "text-green-600 dark:text-green-400")}>{t("auth.common.passwordRequirementLength")}</span>
                                        </div>

                                        {/* Terms & Conditions */}
                                        <label className={cn("flex items-start gap-3 cursor-pointer mt-4", isLoading && "pointer-events-none opacity-50")}>
                                            <div className="relative flex items-center justify-center mt-0.5">
                                                <input
                                                    type="checkbox"
                                                    disabled={isLoading}
                                                    aria-invalid={!!errors.agreedToTerms}
                                                    aria-describedby={errors.agreedToTerms ? "agreedToTerms-error" : undefined}
                                                    className="peer h-5 w-5 appearance-none rounded-[4px] border border-[#babab4] dark:border-[#333a2e] bg-transparent checked:border-[#d9a441] checked:bg-[#d9a441] focus-visible:ring-2 focus-visible:ring-[#d9a441] focus-visible:ring-offset-1 focus:outline-none disabled:opacity-50 cursor-pointer"
                                                    {...register("agreedToTerms")}
                                                />
                                                <Image
                                                    src="/icons/checkmark.svg"
                                                    alt="Checkmark"
                                                    width={14}
                                                    height={14}
                                                    className="pointer-events-none absolute h-3.5 w-3.5 opacity-0 peer-checked:opacity-100"
                                                />
                                            </div>
                                            <span className="font-manrope text-[13px] leading-snug text-[#292907] dark:text-[#ece9dd]">
                                                I agree to the{" "}
                                                <Link href="/terms" className="font-semibold underline hover:text-[#b8852d] focus-visible:ring-1 focus-visible:ring-[#d9a441]">
                                                    Terms &amp; Conditions
                                                </Link>{" "}
                                                and have read the{" "}
                                                <Link href="/privacy" className="font-semibold underline hover:text-[#b8852d] focus-visible:ring-1 focus-visible:ring-[#d9a441]">
                                                    Privacy Policy
                                                </Link>
                                            </span>
                                        </label>
                                        <div className="min-h-[18px] mt-1">
                                            {errors.agreedToTerms && (
                                                <p id="agreedToTerms-error" className="text-[11px] text-red-500 font-medium">
                                                    {errors.agreedToTerms.message}
                                                </p>
                                            )}
                                        </div>

                                        {/* Buttons */}
                                        <div className="flex flex-col items-center gap-1 mt-4">
                                            <div className="relative w-full">
                                                <Button
                                                    type="submit"
                                                    disabled={isLoading}
                                                    className="h-auto min-h-[44px] w-full rounded-[42px] bg-[#d9a441] px-4 py-2 font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-[#d9a441]/90 disabled:opacity-50 cursor-pointer"
                                                >
                                                    {localLoading ? <Spinner className="mr-2" /> : t("auth.common.createAccount").toUpperCase()}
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
                                                    href="/login/phone?from=signup"
                                                    className={cn(
                                                        "flex items-center justify-center gap-2 w-full h-[44px] rounded-[42px] border px-4 font-manrope text-sm font-medium leading-5 transition-all",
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
                                                        "flex items-center justify-center gap-2 w-full h-[44px] rounded-[42px] border px-4 font-manrope text-sm font-medium leading-5 transition-all disabled:opacity-50 cursor-pointer",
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

                                    {/* Login Link */}
                                    <div className="inline-flex flex-wrap items-center gap-1">
                                        <span className="font-manrope text-center text-sm font-bold leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#a0a597]">
                                            {t("auth.common.alreadyHaveAccount")}
                                        </span>
                                        <Link
                                            href="/login"
                                            className={cn(
                                                "font-bricolage text-center text-sm font-normal leading-5 tracking-[-0.17px] text-[#d9a441] underline",
                                                isLoading && "pointer-events-none opacity-50"
                                            )}
                                        >
                                            {t("auth.common.signIn")}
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
                        src="/assets/signup-lms-image.jpg"
                        alt={t("auth.signup.heroAlt")}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                        priority
                    />
                    <button
                        type="button"
                        aria-label={t("auth.common.close")}
                        onClick={() => router.push("/")}
                        className="absolute right-[22px] top-6 flex h-[43px] w-[43px] items-center justify-center rounded-full bg-[#faf8f2] dark:bg-[#252e20] transition-transform hover:scale-105"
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