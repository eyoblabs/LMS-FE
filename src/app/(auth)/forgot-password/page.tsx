"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthBackground } from "@/components/AuthBackground";
import { useAuthStore } from "@/stores/authStore";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordFormSchema, type ForgotPasswordFormSchema } from "@/lib/form-validation";
import { Spinner } from "@/components/ui/spinner";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

export default function ForgotPasswordPage() {
    const router = useRouter();
    const { t } = useI18n();
    const { requestPasswordReset, isLoading: globalLoading } = useAuthStore();
    const [localLoading, setLocalLoading] = useState(false);
    const isLoading = globalLoading || localLoading;

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotPasswordFormSchema>({
        resolver: zodResolver(forgotPasswordFormSchema),
        mode: "onBlur",
        defaultValues: {
            email: "",
        },
    });

    const onSubmit = async (data: ForgotPasswordFormSchema) => {
        setLocalLoading(true);
        try {
            await requestPasswordReset(data.email);
            toast.success(t("auth.forgotPassword.sentToast"));
            router.push(`/reset-password?email=${encodeURIComponent(data.email)}`);
        } catch (error: unknown) {
            const msg = error instanceof Error ? error.message : t("auth.forgotPassword.failedToast");
            toast.error(msg);
        } finally {
            setLocalLoading(false);
        }
    };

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
                                {/* Back link */}
                                <Link
                                    href="/login"
                                    className="inline-flex items-center gap-2 font-manrope text-sm font-medium text-[#575757] dark:text-[#a0a597] transition-colors hover:text-[#292907] dark:hover:text-[#ece9dd]"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                    {t("auth.forgotPassword.backToLogin")}
                                </Link>

                                {/* Heading */}
                                <header className="flex flex-col gap-2">
                                    <h1 className="font-bricolage text-[32px] font-semibold leading-10 tracking-[-0.21px] text-black dark:text-[#ece9dd]">
                                        {t("auth.forgotPassword.title")}
                                    </h1>
                                    <p className="font-manrope text-base font-medium leading-6 tracking-[-0.19px] text-[#575757] dark:text-[#a0a597]">
                                        {t("auth.forgotPassword.subtitle")}
                                    </p>
                                </header>

                                {/* Form */}
                                <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
                                    {/* Email Field */}
                                    <label
                                        htmlFor="forgot-email"
                                        className={cn(
                                            "flex flex-col justify-between min-h-[64px] rounded-lg border px-3 pb-2.5 pt-2 bg-transparent transition-colors",
                                            errors.email
                                                ? "border-red-500/80 focus-within:border-red-500"
                                                : "border-[#babab4] dark:border-[#333a2e] focus-within:border-[#d9a441]"
                                        )}
                                    >
                                        <div className="flex items-center justify-between gap-2 h-[18px]">
                                            <span className="shrink-0 font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907] dark:text-[#ece9dd]">
                                                Email
                                            </span>
                                            {errors.email?.message && (
                                                <span className="truncate text-right font-manrope text-[11px] font-medium text-red-500">
                                                    {errors.email.message}
                                                </span>
                                            )}
                                        </div>
                                        <input
                                            id="forgot-email"
                                            type="email"
                                            autoComplete="email"
                                            placeholder="Enter your email address"
                                            disabled={isLoading}
                                            className="h-auto border-0 bg-transparent p-0 font-manrope text-sm font-normal leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#ece9dd] placeholder:text-[#babab4] dark:placeholder:text-[#666d60] outline-none disabled:opacity-50"
                                            {...register("email")}
                                        />
                                    </label>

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
                                    <span className="font-manrope text-center text-sm font-bold leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#a0a597]">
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
