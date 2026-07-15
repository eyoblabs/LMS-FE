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
import { forgotPasswordFormSchema, type ForgotPasswordFormSchema } from "@/lib/form-validation";
import { Spinner } from "@/components/ui/spinner";

export default function ForgotPasswordPage() {
    const router = useRouter();
    const { requestPasswordReset, isLoading: globalLoading } = useAuthStore();
    const [localLoading, setLocalLoading] = useState(false);
    const isLoading = globalLoading || localLoading;

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotPasswordFormSchema>({
        resolver: zodResolver(forgotPasswordFormSchema),
        defaultValues: {
            email: "",
        },
    });

    const onSubmit = async (data: ForgotPasswordFormSchema) => {
        setLocalLoading(true);
        try {
            await requestPasswordReset(data.email);
            toast.success("Reset code sent! Check your email.");
            router.push(`/reset-password?email=${encodeURIComponent(data.email)}`);
        } catch (error: any) {
            const msg = error?.response?.data?.error || error?.message || "Failed to send reset code";
            toast.error(msg);
        } finally {
            setLocalLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-[#f5f5f0] p-4 relative">
            <AuthBackground />
            <section className="mx-auto flex w-full max-w-[560px] items-center justify-center overflow-hidden rounded-[17px] bg-white shadow-lg relative z-10">
                <div className="flex w-full flex-col overflow-y-auto bg-white px-6 py-10 md:px-10 md:py-12 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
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
                    <div className="flex flex-1 items-center justify-center">
                        <div className="w-full max-w-[432px]">
                            <div className="flex flex-col gap-8">
                                {/* Back link */}
                                <Link
                                    href="/login"
                                    className="inline-flex items-center gap-2 font-manrope text-sm font-medium text-[#575757] transition-colors hover:text-[#292907]"
                                >
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    Back to login
                                </Link>

                                {/* Heading */}
                                <header className="flex flex-col gap-2">
                                    <h1 className="font-bricolage text-[32px] font-semibold leading-10 tracking-[-0.21px] text-black">
                                        Forgot password?
                                    </h1>
                                    <p className="font-manrope text-base font-medium leading-6 tracking-[-0.19px] text-[#575757]">
                                        No worries! Enter your email and we&apos;ll send you a reset code.
                                    </p>
                                </header>

                                {/* Form */}
                                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                                    {/* Email Field */}
                                    <div className="flex flex-col gap-2">
                                        <label
                                            htmlFor="forgot-email"
                                            className="flex flex-col gap-1 rounded-lg border border-[#babab4] px-3 pb-3 pt-2 transition-colors focus-within:border-[#d9a441]"
                                        >
                                            <span className="font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907]">
                                                Email
                                            </span>
                                            <input
                                                id="forgot-email"
                                                type="email"
                                                autoComplete="email"
                                                placeholder="Enter your email address"
                                                disabled={isLoading}
                                                className="h-auto border-0 bg-transparent p-0 font-manrope text-sm font-normal leading-5 tracking-[-0.17px] text-[#292907] placeholder:text-[#babab4] outline-none disabled:opacity-50"
                                                {...register("email")}
                                            />
                                        </label>
                                        {errors.email && (
                                            <p className="px-1 text-xs text-red-500">{errors.email.message}</p>
                                        )}
                                    </div>

                                    {/* Submit Button */}
                                    <Button
                                        type="submit"
                                        disabled={isLoading}
                                        className="h-auto min-h-[53px] w-full rounded-[42px] bg-[#d9a441] px-4 py-[15px] font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-[#d9a441]/90 disabled:opacity-50 cursor-pointer"
                                    >
                                        {localLoading ? <Spinner className="mr-2" /> : "SEND RESET CODE"}
                                    </Button>
                                </form>

                                {/* Back to login link */}
                                <div className="inline-flex flex-wrap items-center gap-1">
                                    <span className="font-manrope text-center text-sm font-bold leading-5 tracking-[-0.17px] text-[#292907]">
                                        Remember your password?
                                    </span>
                                    <Link
                                        href="/login"
                                        className="font-bricolage text-center text-sm font-normal leading-5 tracking-[-0.17px] text-[#d9a441] underline"
                                    >
                                        Sign In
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
