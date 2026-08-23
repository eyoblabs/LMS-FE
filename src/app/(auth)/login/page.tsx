"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeClosedIcon, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthBackground } from "@/components/AuthBackground";
import { useAuthStore } from "@/stores/authStore";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginFormSchema, type LoginFormSchema } from "@/lib/form-validation";
import { Spinner } from "@/components/ui/spinner";
import { GoogleLogin } from "@react-oauth/google";
import { extractErrorMessage } from "@/lib/utils";
import { getHomePathForRole } from "@/lib/auth/roleRouting";

export default function LoginPage() {
    const router = useRouter();
    const { login, isLoading: globalLoading } = useAuthStore();
    const [localLoading, setLocalLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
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

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormSchema>({
        resolver: zodResolver(loginFormSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = async (data: LoginFormSchema) => {
        setLocalLoading(true);
        try {
            await login(data);
            await useAuthStore.getState().fetchCurrentUser();
            toast.success("Welcome back! You're now signed in.");
            redirectToPostAuthRoute(useAuthStore.getState().user);
        } catch (error: unknown) {
            const msg = extractErrorMessage(error, "Incorrect email or password. Please try again.");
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
            toast.success("Google login successful");
            redirectToPostAuthRoute(useAuthStore.getState().user);
        } catch (error: unknown) {
            const msg = extractErrorMessage(error, "Google login failed");
            toast.error(msg);
        } finally {
            setIsGoogleLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-[#f5f5f0] p-4 relative">
            <AuthBackground />
            <section className="mx-auto grid w-full max-w-240 grid-cols-1 overflow-hidden rounded-[17px] bg-white shadow-lg md:grid-cols-2 md:min-h-[638px] md:h-auto relative z-10">
                {/* Left Side — Form */}
                <div className="flex flex-col bg-white px-6 pb-6 pt-4 md:px-4.5 md:pb-6 md:pt-4">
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
                        <div className="w-full max-w-180">
                            <div className="flex flex-col gap-6">
                                {/* Heading */}
                                <header className="flex flex-col">
                                    <h1 className="font-bricolage text-[32px] font-semibold leading-10 tracking-[-0.21px] text-black">
                                        Welcome to Gubaye bet
                                    </h1>
                                    <p className="font-manrope text-lg font-medium leading-6 tracking-[-0.19px] text-black">
                                        Sign in to continue your learning journey
                                    </p>
                                </header>

                                {/* Form */}
                                <div className="flex flex-col gap-4.25">
                                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                                        <div className="flex flex-col gap-2">
                                            <div className="flex flex-col gap-4">
                                                {/* Email Field */}
                                                <label
                                                    htmlFor="email"
                                                    className="flex flex-col gap-1 rounded-lg border border-[#babab4] px-3 pb-3 pt-2"
                                                >
                                                    <span className="font-manrope text-[12.8px] font-medium leading-4.25 tracking-[-0.13px] text-[#292907]">
                                                        Email
                                                    </span>
                                                    <input
                                                        id="email"
                                                        type="email"
                                                        autoComplete="email"
                                                        placeholder="Enter your email"
                                                        disabled={isLoading}
                                                        className="h-auto border-0 bg-transparent p-0 font-manrope text-base font-normal leading-5 tracking-[-0.17px] text-[#292907] placeholder:text-[#babab4] outline-none disabled:opacity-50"
                                                        {...register("email")}
                                                    />
                                                </label>
                                                {errors.email && (
                                                    <p className="px-1 text-xs text-red-500">{errors.email.message}</p>
                                                )}

                                                {/* Password Field */}
                                                <label
                                                    htmlFor="password"
                                                    className="flex flex-col gap-1 rounded-lg border border-[#babab4] px-3 pb-3 pt-2"
                                                >
                                                    <span className="font-manrope text-[12.8px] font-medium leading-4.25 tracking-[-0.13px] text-[#292907]">
                                                        Password
                                                    </span>
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            id="password"
                                                            type={showPassword ? "text" : "password"}
                                                            autoComplete="current-password"
                                                            placeholder="Enter your password"
                                                            disabled={isLoading}
                                                            className="h-auto flex-1 min-w-0 border-0 bg-transparent p-0 font-manrope text-base font-normal leading-5 tracking-[-0.17px] text-[#292907] placeholder:text-[#babab4] outline-none disabled:opacity-50"
                                                            {...register("password")}
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => setShowPassword(!showPassword)}
                                                            className="shrink-0 text-[#babab4] hover:text-[#292907] transition-colors flex items-center justify-center p-1"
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
                                                    <p className="px-1 text-xs text-red-500">{errors.password.message}</p>
                                                )}
                                            </div>

                                            {/* Forgot Password */}
                                            <Link
                                                href="/forgot-password"
                                                className={`font-manrope text-[14.9px] font-medium leading-[21.3px] tracking-[-0.17px] text-[#d9a441] self-start hover:underline ${isLoading ? 'pointer-events-none opacity-50' : ''}`}
                                            >
                                                forget password ?
                                            </Link>
                                        </div>

                                        {/* Buttons */}
                                        <div className="flex flex-col items-center gap-1">
                                            <Button
                                                type="submit"
                                                disabled={isLoading}
                                                className="h-auto min-h-11 w-full rounded-[42px] bg-[#d9a441] px-4 py-2 font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-[#d9a441]/90 disabled:opacity-50 cursor-pointer"
                                            >
                                                {localLoading ? <Spinner className="mr-2" /> : "LOG IN"}
                                            </Button>

                                            <div className="font-manrope text-center text-xs font-bold leading-normal tracking-[-0.17px] text-[#292907] mt-2">
                                                OR
                                            </div>

                                            <Link
                                                href="/login/phone"
                                                className={`flex items-center justify-center gap-2 w-full h-11 rounded-[42px] border border-[#d1d5db] bg-white px-4 font-manrope text-sm font-medium leading-5 text-[#292907] hover:bg-gray-50 transition-colors mt-2 ${isLoading ? 'pointer-events-none opacity-50' : ''}`}
                                            >
                                                <Phone className="h-5 w-5" />
                                                Continue with Phone
                                            </Link>

                                            <div className="relative mt-2 w-full">
                                                <button
                                                    type="button"
                                                    disabled={isLoading}
                                                    onClick={() => googleBtnRef.current?.querySelector<HTMLElement>('[role="button"]')?.click()}
                                                    className="flex items-center justify-center gap-2 w-full h-11 rounded-[42px] border border-[#d1d5db] bg-white px-4 font-manrope text-sm font-medium leading-5 text-[#292907] hover:bg-gray-50 transition-colors disabled:opacity-50 cursor-pointer"
                                                >
                                                    {isGoogleLoading ? (
                                                        <Spinner className="mr-2" />
                                                    ) : (
                                                        <svg className="h-5 w-5" viewBox="0 0 24 24">
                                                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                                                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                                        </svg>
                                                    )}
                                                    Continue with Google
                                                </button>
                                                <div ref={googleBtnRef} className="absolute inset-0 opacity-0 pointer-events-none overflow-hidden">
                                                    <GoogleLogin
                                                        onSuccess={handleGoogleSuccess}
                                                        onError={() => toast.error("Google login failed")}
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
                                        <span className="font-manrope text-center text-sm font-bold leading-5 tracking-[-0.17px] text-[#292907]">
                                            New to Gubaye bet?
                                        </span>
                                        <Link
                                            href="/signup"
                                            className={`font-bricolage text-center text-sm font-normal leading-5 tracking-[-0.17px] text-[#d9a441] underline ${isLoading ? 'pointer-events-none opacity-50' : ''}`}
                                        >
                                            Create An Account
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
                        alt="Elderly Orthodox monk studying by candlelight"
                        fill
                        className="object-cover"
                        priority
                    />
                    <button
                        type="button"
                        aria-label="Close"
                        onClick={() => router.push("/")}
                        className="absolute right-5.5 top-6 flex h-10.75 w-10.75 items-center justify-center rounded-full bg-[#faf8f2] transition-transform hover:scale-105"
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