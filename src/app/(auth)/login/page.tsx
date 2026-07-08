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

export default function LoginPage() {
    const router = useRouter();
    const { login, isLoading: globalLoading } = useAuthStore();
    const [localLoading, setLocalLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const isLoading = globalLoading || localLoading || isGoogleLoading;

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
            toast.success("Login successful");
            router.push("/dashboard");
        } catch (error: any) {
            const msg = error?.response?.data?.error || error?.message || "Login failed";
            toast.error(msg);
        } finally {
            setLocalLoading(false);
        }
    };

    const handleGoogleLogin = () => {
        setIsGoogleLoading(true);
        // TODO: connect Google OAuth
        console.log("Google login");
        setTimeout(() => setIsGoogleLoading(false), 2000); // mock loading
    };

    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-[#f5f5f0] p-4 relative">
            <AuthBackground />
            <section className="mx-auto grid w-full max-w-[960px] grid-cols-1 overflow-hidden rounded-[17px] bg-white shadow-lg md:grid-cols-2 md:h-[638px] relative z-10">
                {/* Left Side — Form */}
                <div className="flex flex-col overflow-y-auto bg-white px-6 pb-10 pt-6 md:px-[18px] md:pb-8 md:pt-[18px] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    {/* Logo */}
                    <header className="mb-[18px] flex items-start justify-between">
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
                                                    <input
                                                        id="password"
                                                        type="password"
                                                        autoComplete="current-password"
                                                        placeholder="Enter your password"
                                                        disabled={isLoading}
                                                        className="h-auto border-0 bg-transparent p-0 font-manrope text-sm font-normal leading-5 tracking-[-0.17px] text-[#292907] placeholder:text-[#babab4] outline-none disabled:opacity-50"
                                                        {...register("password")}
                                                    />
                                                </label>
                                                {errors.password && (
                                                    <p className="px-1 text-xs text-red-500">{errors.password.message}</p>
                                                )}
                                            </div>

                                            {/* Forgot Password */}
                                            <Link
                                                href="#"
                                                className="font-manrope text-[14.9px] font-medium leading-[21.3px] tracking-[-0.17px] text-[#520801] self-start"
                                            >
                                                forget password ?
                                            </Link>
                                        </div>

                                        {/* Buttons */}
                                        <div className="flex flex-col items-center gap-1">
                                            <Button
                                                type="submit"
                                                disabled={isLoading}
                                                className="h-auto min-h-[53px] w-full rounded-[42px] bg-[#d9a441] px-4 py-[15px] font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-[#d9a441]/90 disabled:opacity-50"
                                            >
                                                {localLoading ? <Spinner className="mr-2" /> : "LOG IN"}
                                            </Button>

                                            <div className="font-manrope text-center text-xs font-bold leading-normal tracking-[-0.17px] text-[#292907]">
                                                OR
                                            </div>

                                            <Button
                                                type="button"
                                                variant="outline"
                                                disabled={isLoading}
                                                onClick={handleGoogleLogin}
                                                className="h-auto min-h-[53px] w-full rounded-[42px] border border-[#babab4] bg-white px-4 py-[15px] font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-white disabled:opacity-50"
                                            >
                                                {isGoogleLoading ? (
                                                    <Spinner className="mr-2" />
                                                ) : (
                                                    <Image src="/icons/google.svg" alt="Google" width={20} height={20} className="mr-2 shrink-0" />
                                                )}
                                                CONTINUE WITH GOOGLE
                                            </Button>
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