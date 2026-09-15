"use client";

import { useState, useRef } from "react";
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
import { extractErrorMessage, normalizeEthiopianPhone } from "@/lib/utils";

export default function SignUpPage() {
    const router = useRouter();
    const { register: registerUser, isLoading: globalLoading } = useAuthStore();
    const [localLoading, setLocalLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const isLoading = globalLoading || localLoading || isGoogleLoading;
    const googleBtnRef = useRef<HTMLDivElement>(null);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<SignupFormSchema>({
        resolver: zodResolver(signupFormSchema),
        mode: "onChange",
        reValidateMode: "onChange",
        defaultValues: {
            fullName: "",
            email: "",
            phone: "",
            password: "",
            confirmPassword: "",
            agreedToTerms: false,
        },
    });

    const passwordValue = watch("password") || "";
    const confirmPasswordValue = watch("confirmPassword") || "";
    const showPasswordMismatch = confirmPasswordValue.length > 0 && passwordValue !== confirmPasswordValue;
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
            toast.success("Account created! We've sent a verification code to your email.");
            router.push(`/verify-email?email=${encodeURIComponent(data.email)}`);
        } catch (error: unknown) {
            const msg = extractErrorMessage(error, "Registration failed. Please try again.");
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
            toast.success("Google signup successful");
            const currentUser = useAuthStore.getState().user;
            const onboardingComplete = currentUser?.isOnboardingComplete ?? false;
            router.push(onboardingComplete ? "/dashboard" : "/onboarding");
        } catch (error: unknown) {
            const msg = extractErrorMessage(error, "Google signup failed");
            toast.error(msg);
        } finally {
            setIsGoogleLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-[#f5f5f0] p-4 relative">
            <AuthBackground />
            <section className="mx-auto grid w-full max-w-[960px] grid-cols-1 overflow-hidden rounded-[17px] bg-white shadow-lg md:grid-cols-2 md:min-h-[638px] md:h-auto relative z-10">
                {/* Left Side — Form */}
                <div className="flex flex-col bg-white px-6 pb-6 pt-4 md:px-[18px] md:pb-6 md:pt-4">
                    {/* Logo */}
                    <header className="mb-3 flex items-start justify-between">
                        <Link href="/">
                            <Image
                                src="/assets/logo.png"
                                alt="Logo"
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
                                    <h1 className="font-bricolage text-[32px] font-semibold leading-10 tracking-[-0.21px] text-black">
                                        Create your account
                                    </h1>
                                    <p className="font-manrope text-lg font-medium leading-6 tracking-[-0.19px] text-black">
                                        Join Gubaye bet and start your learning journey
                                    </p>
                                </header>

                                {/* Form */}
                                <div className="flex flex-col gap-4">
                                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {/* Full Name Field */}
                                            <div className="flex flex-col gap-1">
                                                <label
                                                    htmlFor="fullName"
                                                    className="flex flex-col gap-0.5 rounded-lg border border-[#babab4] px-3 pb-2 pt-1.5"
                                                >
                                                    <span className="font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907]">
                                                        Full Name
                                                    </span>
                                                    <input
                                                        id="fullName"
                                                        type="text"
                                                        autoComplete="name"
                                                        placeholder="John Doe"
                                                        disabled={isLoading}
                                                        className="h-auto border-0 bg-transparent p-0 font-manrope text-base font-normal leading-5 tracking-[-0.17px] text-[#292907] placeholder:text-[#babab4] outline-none disabled:opacity-50"
                                                        {...register("fullName")}
                                                    />
                                                </label>
                                                {errors.fullName && (
                                                    <p className="px-1 text-[10px] text-red-500">{errors.fullName.message}</p>
                                                )}
                                            </div>

                                            {/* Email Field */}
                                            <div className="flex flex-col gap-1">
                                                <label
                                                    htmlFor="email"
                                                    className="flex flex-col gap-0.5 rounded-lg border border-[#babab4] px-3 pb-2 pt-1.5"
                                                >
                                                    <span className="font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907]">
                                                        Email
                                                    </span>
                                                    <input
                                                        id="email"
                                                        type="email"
                                                        autoComplete="email"
                                                        placeholder="John@example.com"
                                                        disabled={isLoading}
                                                        className="h-auto border-0 bg-transparent p-0 font-manrope text-base font-normal leading-5 tracking-[-0.17px] text-[#292907] placeholder:text-[#babab4] outline-none disabled:opacity-50"
                                                        {...register("email")}
                                                    />
                                                </label>
                                                {errors.email && (
                                                    <p className="px-1 text-[10px] text-red-500">{errors.email.message}</p>
                                                )}
                                            </div>

                                            {/* Password Field */}
                                            <div className="flex flex-col gap-1">
                                                <label
                                                    htmlFor="password"
                                                    className="flex flex-col gap-0.5 rounded-lg border border-[#babab4] px-3 pb-2 pt-1.5"
                                                >
                                                    <span className="font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907]">
                                                        Password
                                                    </span>
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            id="password"
                                                            type={showPassword ? "text" : "password"}
                                                            autoComplete="new-password"
                                                            placeholder="*******"
                                                            disabled={isLoading}
                                                            className="h-auto flex-1 min-w-0 border-0 bg-transparent p-0 font-manrope text-base font-normal leading-5 tracking-[-0.17px] text-[#292907] placeholder:text-[#babab4] outline-none disabled:opacity-50"
                                                            {...register("password")}
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => setShowPassword(!showPassword)}
                                                            className="flex-shrink-0 text-[#babab4] hover:text-[#292907] transition-colors flex items-center justify-center p-1"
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
                                                {errors.password && (
                                                    <p className="px-1 text-[10px] text-red-500">{errors.password.message}</p>
                                                )}
                                            </div>

                                            {/* Confirm Password Field */}
                                            <div className="flex flex-col gap-1">
                                                <label
                                                    htmlFor="confirmPassword"
                                                    className="flex flex-col gap-0.5 rounded-lg border border-[#babab4] px-3 pb-2 pt-1.5"
                                                >
                                                    <span className="font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907]">
                                                        Confirm Password
                                                    </span>
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            id="confirmPassword"
                                                            type={showConfirmPassword ? "text" : "password"}
                                                            autoComplete="new-password"
                                                            placeholder="*******"
                                                            disabled={isLoading}
                                                            className="h-auto flex-1 min-w-0 border-0 bg-transparent p-0 font-manrope text-base font-normal leading-5 tracking-[-0.17px] text-[#292907] placeholder:text-[#babab4] outline-none disabled:opacity-50"
                                                            {...register("confirmPassword")}
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                            className="shrink-0 text-[#babab4] hover:text-[#292907] transition-colors flex items-center justify-center p-1"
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
                                                {errors.confirmPassword ? (
                                                    <p className="px-1 text-[10px] text-red-500">{errors.confirmPassword.message}</p>
                                                ) : showPasswordMismatch ? (
                                                    <p className="px-1 text-[10px] text-red-500">Passwords do not match</p>
                                                ) : null}
                                            </div>
                                        </div>

                                        {/* Password Criteria */}
                                        <div className="flex flex-wrap gap-x-4 gap-y-1 font-manrope text-[11px] font-medium text-[#7a7a7a]">
                                            <span className={`transition-colors ${hasUppercase ? 'text-green-600' : ''}`}>• At least 1 uppercase letter</span>
                                            <span className={`transition-colors ${hasNumber ? 'text-green-600' : ''}`}>• At least 1 number</span>
                                            <span className={`transition-colors ${hasSpecial ? 'text-green-600' : ''}`}>• At least 1 special character</span>
                                            <span className={`transition-colors ${hasMinLength ? 'text-green-600' : ''}`}>• Minimum 8 characters</span>
                                        </div>

                                            {/* Terms & Conditions */}
                                        <label className={`flex items-start gap-3 cursor-pointer mt-4 ${isLoading ? 'pointer-events-none opacity-50' : ''}`}>
                                            <div className="relative flex items-center justify-center mt-0.5">
                                                <input
                                                    type="checkbox"
                                                    disabled={isLoading}
                                                    aria-invalid={!!errors.agreedToTerms}
                                                    aria-describedby={errors.agreedToTerms ? "agreedToTerms-error" : undefined}
                                                    className="peer h-5 w-5 appearance-none rounded-[4px] border border-[#babab4] bg-transparent checked:border-[#d9a441] checked:bg-[#d9a441] focus-visible:ring-2 focus-visible:ring-[#d9a441] focus-visible:ring-offset-1 focus:outline-none disabled:opacity-50 cursor-pointer"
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
                                            <span className="font-manrope text-[13px] leading-snug text-[#292907]">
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
                                        {errors.agreedToTerms && (
                                            <p id="agreedToTerms-error" className="text-[11px] text-red-500 font-medium">
                                                {errors.agreedToTerms.message}
                                            </p>
                                        )}

                                        {/* Buttons */}
                                        <div className="flex flex-col items-center gap-1 mt-7">
                                            <Button
                                                type="submit"
                                                disabled={isLoading}
                                                className="h-auto min-h-[44px] w-full rounded-[42px] bg-[#d9a441] px-4 py-2 font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-[#d9a441]/90 disabled:opacity-50 cursor-pointer"
                                            >
                                                {localLoading ? <Spinner className="mr-2" /> : "CREATE ACCOUNT"}
                                            </Button>

                                            <div className="font-manrope text-center text-xs font-bold leading-normal tracking-[-0.17px] text-[#292907] mt-2">
                                                OR
                                            </div>

                                            <Link
                                                href="/login/phone?from=signup"
                                                className={`flex items-center justify-center gap-2 w-full h-[44px] rounded-[42px] border border-[#d1d5db] bg-white px-4 font-manrope text-sm font-medium leading-5 text-[#292907] hover:bg-gray-50 transition-colors mt-2 ${isLoading ? 'pointer-events-none opacity-50' : ''}`}
                                            >
                                                <Phone className="h-5 w-5" />
                                                Continue with Phone
                                            </Link>

                                            <div className="relative mt-2 w-full">
                                                <button
                                                    type="button"
                                                    disabled={isLoading}
                                                    onClick={() => googleBtnRef.current?.querySelector<HTMLElement>('[role="button"]')?.click()}
                                                    className="flex items-center justify-center gap-2 w-full h-[44px] rounded-[42px] border border-[#d1d5db] bg-white px-4 font-manrope text-sm font-medium leading-5 text-[#292907] hover:bg-gray-50 transition-colors disabled:opacity-50 cursor-pointer"
                                                >
                                                    {isGoogleLoading ? (
                                                        <Spinner className="mr-2" />
                                                    ) : (
                                                        <svg className="h-5 w-5" viewBox="0 0 24 24">
                                                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                                                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                                                        </svg>
                                                    )}
                                                    Continue with Google
                                                </button>
                                                <div ref={googleBtnRef} className="absolute inset-0 opacity-0 pointer-events-none overflow-hidden">
                                                    <GoogleLogin
                                                        onSuccess={handleGoogleSuccess}
                                                        onError={() => toast.error("Google signup failed")}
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
                                        <span className="font-manrope text-center text-sm font-bold leading-5 tracking-[-0.17px] text-[#292907]">
                                            Already have an account?
                                        </span>
                                        <Link
                                            href="/login"
                                            className={`font-bricolage text-center text-sm font-normal leading-5 tracking-[-0.17px] text-[#d9a441] underline ${isLoading ? 'pointer-events-none opacity-50' : ''}`}
                                        >
                                            Sign In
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
                        src="/assets/signup-lms-image.png"
                        alt="Ethiopian Orthodox LMS Signup"
                        fill
                        className="object-cover"
                        priority
                    />
                    <button
                        type="button"
                        aria-label="Close"
                        onClick={() => router.push("/")}
                        className="absolute right-[22px] top-6 flex h-[43px] w-[43px] items-center justify-center rounded-full bg-[#faf8f2] transition-transform hover:scale-105"
                    >
                        <Image
                            src="/icons/close.svg"
                            alt="Close"
                            width={20}
                            height={20}
                        />
                    </button>
                </aside>
            </section>
        </main>
    );
}