"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AuthBackground } from "@/components/AuthBackground";
import { useAuthStore } from "@/stores/authStore";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginFormSchema, type LoginFormSchema } from "@/lib/form-validation";
import { Spinner } from "@/components/ui/spinner";
import { GoogleLogin } from "@react-oauth/google";

export default function LoginPage() {
    const router = useRouter();
    const { login, isLoading: globalLoading } = useAuthStore();
    const [localLoading, setLocalLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const isLoading = globalLoading || localLoading || isGoogleLoading;

    const redirectToPostAuthRoute = (currentUser = useAuthStore.getState().user) => {
        const onboardingComplete = currentUser?.isOnboardingComplete ?? false;
        router.push(onboardingComplete ? "/dashboard" : "/onboarding");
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
            toast.success("Login successful");
            redirectToPostAuthRoute(useAuthStore.getState().user);
        } catch (error: any) {
            const msg = error?.response?.data?.error || error?.message || "Login failed";
            toast.error(msg);
        } finally {
            setLocalLoading(false);
        }
    };

    const handleGoogleSuccess = async (credentialResponse: any) => {
        if (!credentialResponse.credential) return;
        setIsGoogleLoading(true);
        try {
            await useAuthStore.getState().loginWithGoogle(credentialResponse.credential);
            await useAuthStore.getState().fetchCurrentUser();
            toast.success("Google login successful");
            redirectToPostAuthRoute(useAuthStore.getState().user);
        } catch (error: any) {
            const msg = error?.response?.data?.error || error?.message || "Google login failed";
            toast.error(msg);
        } finally {
            setIsGoogleLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-[#f5f5f0] p-4 relative">
            <AuthBackground />
            <section className="mx-auto grid w-full max-w-[960px] grid-cols-1 overflow-hidden rounded-[17px] bg-white shadow-lg md:grid-cols-2 md:h-[638px] relative z-10">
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
                                <div className="flex flex-col gap-[17px]">
                                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                                        <div className="flex flex-col gap-2">
                                            <div className="flex flex-col gap-4">
                                                {/* Email Field */}
                                                <label
                                                    htmlFor="email"
                                                    className="flex flex-col gap-1 rounded-lg border border-[#babab4] px-3 pb-3 pt-2"
                                                >
                                                    <span className="font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907]">
                                                        Email
                                                    </span>
                                                    <input
                                                        id="email"
                                                        type="email"
                                                        autoComplete="email"
                                                        placeholder="Enter your email"
                                                        disabled={isLoading}
                                                        className="h-auto border-0 bg-transparent p-0 font-manrope text-sm font-normal leading-5 tracking-[-0.17px] text-[#292907] placeholder:text-[#babab4] outline-none disabled:opacity-50"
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
                                                    <span className="font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907]">
                                                        Password
                                                    </span>
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            id="password"
                                                            type={showPassword ? "text" : "password"}
                                                            autoComplete="current-password"
                                                            placeholder="Enter your password"
                                                            disabled={isLoading}
                                                            className="h-auto flex-1 border-0 bg-transparent p-0 font-manrope text-sm font-normal leading-5 tracking-[-0.17px] text-[#292907] placeholder:text-[#babab4] outline-none disabled:opacity-50"
                                                            {...register("password")}
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => setShowPassword(!showPassword)}
                                                            className="flex-shrink-0 text-[#babab4] hover:text-[#292907] transition-colors"
                                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                                        >
                                                            {showPassword ? (
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                                                            ) : (
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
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
                                                className="font-manrope text-[14.9px] font-medium leading-[21.3px] tracking-[-0.17px] text-[#d9a441] self-start hover:underline"
                                            >
                                                forget password ?
                                            </Link>
                                        </div>

                                        {/* Buttons */}
                                        <div className="flex flex-col items-center gap-1">
                                            <Button
                                                type="submit"
                                                disabled={isLoading}
                                                className="h-auto min-h-[44px] w-full rounded-[42px] bg-[#d9a441] px-4 py-2 font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-[#d9a441]/90 disabled:opacity-50 cursor-pointer"
                                            >
                                                {localLoading ? <Spinner className="mr-2" /> : "LOG IN"}
                                            </Button>

                                            <div className="font-manrope text-center text-xs font-bold leading-normal tracking-[-0.17px] text-[#292907]">
                                                OR
                                            </div>

                                            <div className="mt-1 w-full">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        const googleButton = document.querySelector<HTMLElement>(".google-signin-button")
                                                        googleButton?.click()
                                                    }}
                                                    disabled={isLoading}
                                                    className="flex h-auto min-h-[44px] w-full items-center justify-center gap-3 rounded-[42px] border border-[#d0d0c7] bg-white px-4 py-2 font-sans text-sm font-medium leading-5 text-[#292907] shadow-sm transition-colors hover:bg-[#f8f7f2] disabled:opacity-50 cursor-pointer"
                                                >
                                                    <Image
                                                        src="/icons/google.svg"
                                                        alt="Google"
                                                        width={20}
                                                        height={20}
                                                        className="h-5 w-5"
                                                    />
                                                    <span>Continue with Google</span>
                                                </button>
                                                <div className="hidden">
                                                    <GoogleLogin
                                                        onSuccess={handleGoogleSuccess}
                                                        onError={() => toast.error("Google login failed")}
                                                        width="200"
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
                                            className="font-bricolage text-center text-sm font-normal leading-5 tracking-[-0.17px] text-[#d9a441] underline"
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
                    <Button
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
                    </Button>
                </aside>
            </section>
        </main>
    );
}