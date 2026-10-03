"use client";

import { useState, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ShieldAlert, Mail, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthBackground } from "@/components/AuthBackground";
import { useAuthStore } from "@/stores/authStore";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    phoneLoginSchema,
    phoneSignupSchema,
    phoneOtpSchema,
    type PhoneLoginSchema,
    type PhoneSignupSchema,
    type PhoneOtpSchema,
} from "@/lib/form-validation";
import { Spinner } from "@/components/ui/spinner";
import { extractErrorMessage } from "@/lib/utils";
import { getHomePathForRole } from "@/lib/auth/roleRouting";

function PhoneLoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const isSignup = searchParams.get("from") === "signup";
    const { sendPhoneOtp, verifyPhoneOtp, isLoading: globalLoading, otpCountdown } = useAuthStore();
    const [localLoading, setLocalLoading] = useState(false);
    const [otpSent, setOtpSent] = useState(false);
    const [phone, setPhone] = useState("");
    const [fullName, setFullName] = useState("");
    const [suspensionError, setSuspensionError] = useState<string | null>(null);
    const isLoading = globalLoading || localLoading;

    const redirectToPostAuthRoute = (currentUser = useAuthStore.getState().user) => {
        if (!currentUser?.isOnboardingComplete) {
            router.replace("/onboarding");
            return;
        }
        const next = new URLSearchParams(window.location.search).get("next");
        if (next && next.startsWith("/") && !next.startsWith("//")) {
            router.replace(next);
            return;
        }
        router.replace(getHomePathForRole(currentUser?.role));
    };

    const loginForm = useForm<PhoneLoginSchema>({
        resolver: zodResolver(phoneLoginSchema),
        mode: "onBlur",
        defaultValues: { phone: "" },
    });

    const signupForm = useForm<PhoneSignupSchema>({
        resolver: zodResolver(phoneSignupSchema),
        mode: "onBlur",
        defaultValues: { fullName: "", phone: "" },
    });

    const otpForm = useForm<PhoneOtpSchema>({
        resolver: zodResolver(phoneOtpSchema),
        mode: "onBlur",
        defaultValues: { otp: "" },
    });

    const onSendOtp = async (phoneVal: string, nameVal?: string) => {
        setLocalLoading(true);
        setSuspensionError(null);
        try {
            await sendPhoneOtp(phoneVal, isSignup, nameVal);
            setPhone(phoneVal);
            if (nameVal) setFullName(nameVal);
            setOtpSent(true);
            toast.success("Verification code sent to your phone");
        } catch (error: unknown) {
            const errData = (error as { response?: { data?: Record<string, unknown> } })?.response?.data;
            const isSuspended =
                errData?.is_suspended === true ||
                errData?.code === 'ACCOUNT_SUSPENDED' ||
                (typeof errData?.error === 'object' && (errData.error as Record<string, unknown>)?.code === 'ACCOUNT_SUSPENDED') ||
                JSON.stringify(errData || {}).toLowerCase().includes('suspended');

            if (isSuspended) {
                setSuspensionError("Your Gubaye account has been suspended by an administrator. Please contact support.");
            } else {
                const msg = extractErrorMessage(error, "Failed to send verification code");
                toast.error(msg);
            }
        } finally {
            setLocalLoading(false);
        }
    };

    const onVerifyOtp = async (data: PhoneOtpSchema) => {
        setLocalLoading(true);
        try {
            await verifyPhoneOtp(phone, data.otp);
            await useAuthStore.getState().fetchCurrentUser();
            toast.success(isSignup ? "Account created successfully!" : "Welcome back!");
            redirectToPostAuthRoute(useAuthStore.getState().user);
        } catch (error: unknown) {
            const msg = extractErrorMessage(error, "Verification failed");
            toast.error(msg, { duration: 6000 });
        } finally {
            setLocalLoading(false);
        }
    };

    const maskPhone = (p: string) => {
        if (p.length < 8) return p;
        return `${p.slice(0, 5)}****${p.slice(-2)}`;
    };

    const handleResend = async () => {
        if (otpCountdown > 0) return;
        try {
            await sendPhoneOtp(phone, isSignup, fullName);
            toast.success("New code sent");
        } catch (error: unknown) {
            const msg = extractErrorMessage(error, "Failed to resend code");
            toast.error(msg);
        }
    };

    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-[#f5f5f0] dark:bg-[#12160d] p-4 relative">
            <AuthBackground />
            <section className="mx-auto w-full max-w-[480px] overflow-hidden rounded-[17px] bg-white dark:bg-[#1e2318] border border-transparent dark:border-[#2a3624] shadow-lg relative z-10">
                <div className="flex flex-col bg-white dark:bg-[#1e2318] px-6 pb-6 pt-4 md:px-[36px] md:pb-8 md:pt-6">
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
                        <div className="w-full">
                            <div className="flex flex-col gap-6">
                                {/* Heading */}
                                <header className="flex flex-col">
                                    <h1 className="font-bricolage text-[32px] font-semibold leading-10 tracking-[-0.21px] text-black dark:text-[#ece9dd]">
                                        {otpSent
                                            ? "Verify your phone"
                                            : isSignup
                                                ? "Create your account"
                                                : "Welcome back"}
                                    </h1>
                                    <p className="font-manrope text-base font-medium leading-6 tracking-[-0.19px] text-[#575757] dark:text-[#a0a597]">
                                        {otpSent ? (
                                            <>A 6-digit verification code has been sent to <span className="font-semibold text-[#292907] dark:text-[#ece9dd]">{maskPhone(phone)}</span></>
                                        ) : isSignup ? (
                                            "Enter your details to sign up with your phone number"
                                        ) : (
                                            "Enter your phone number to receive a verification code"
                                        )}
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
                                                    Account Suspended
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
                                                        Contact Support
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Phone Form: Signup Mode */}
                                {!otpSent && isSignup && (
                                     <form onSubmit={signupForm.handleSubmit((data) => onSendOtp(data.phone, data.fullName))} noValidate className="flex flex-col gap-4">
                                         {/* Full Name Field */}
                                         <label
                                             htmlFor="fullName"
                                             className={`flex flex-col justify-between min-h-[64px] rounded-lg border px-3 pb-2.5 pt-2 bg-transparent transition-colors ${
                                                 signupForm.formState.errors.fullName
                                                     ? "border-red-500/80 focus-within:border-red-500"
                                                     : "border-[#babab4] dark:border-[#333a2e] focus-within:border-[#d9a441]"
                                             }`}
                                         >
                                             <div className="flex items-center justify-between gap-2 h-[18px]">
                                                 <span className="shrink-0 font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907] dark:text-[#ece9dd]">
                                                     Full Name
                                                 </span>
                                                 {signupForm.formState.errors.fullName?.message && (
                                                     <span className="truncate text-right font-manrope text-[11px] font-medium text-red-500">
                                                         {signupForm.formState.errors.fullName.message}
                                                     </span>
                                                 )}
                                             </div>
                                             <div className="flex items-center gap-2">
                                                 <input
                                                     id="fullName"
                                                     type="text"
                                                     autoComplete="name"
                                                     placeholder="e.g. Abebe Bikila"
                                                     disabled={isLoading}
                                                     className="h-auto flex-1 min-w-0 border-0 bg-transparent p-0 font-manrope text-base font-normal leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#ece9dd] placeholder:text-[#babab4] dark:placeholder:text-[#666d60] outline-none disabled:opacity-50"
                                                     {...signupForm.register("fullName")}
                                                 />
                                                 <UserIcon className="w-4 h-4 text-[#babab4] dark:text-[#666d60] shrink-0" />
                                             </div>
                                         </label>

                                         {/* Phone Field */}
                                         <label
                                             htmlFor="signup-phone"
                                             className={`flex flex-col justify-between min-h-[64px] rounded-lg border px-3 pb-2.5 pt-2 bg-transparent transition-colors ${
                                                 signupForm.formState.errors.phone
                                                     ? "border-red-500/80 focus-within:border-red-500"
                                                     : "border-[#babab4] dark:border-[#333a2e] focus-within:border-[#d9a441]"
                                             }`}
                                         >
                                             <div className="flex items-center justify-between gap-2 h-[18px]">
                                                 <span className="shrink-0 font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907] dark:text-[#ece9dd]">
                                                     Phone Number
                                                 </span>
                                                 {signupForm.formState.errors.phone?.message && (
                                                     <span className="truncate text-right font-manrope text-[11px] font-medium text-red-500">
                                                         {signupForm.formState.errors.phone.message}
                                                     </span>
                                                 )}
                                             </div>
                                             <input
                                                 id="signup-phone"
                                                 type="tel"
                                                 autoComplete="tel"
                                                 placeholder="+251 91 234 5678 or 0912345678"
                                                 disabled={isLoading}
                                                 className="h-auto border-0 bg-transparent p-0 font-manrope text-base font-normal leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#ece9dd] placeholder:text-[#babab4] dark:placeholder:text-[#666d60] outline-none disabled:opacity-50"
                                                 {...signupForm.register("phone")}
                                             />
                                         </label>

                                         <Button
                                            type="submit"
                                            disabled={isLoading}
                                            className="h-auto min-h-[44px] w-full rounded-[42px] bg-[#d9a441] px-4 py-2 font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-[#d9a441]/90 disabled:opacity-50 cursor-pointer mt-2"
                                         >
                                            {localLoading ? <Spinner className="mr-2" /> : "Send Verification Code"}
                                         </Button>
                                     </form>
                                )}

                                {/* Phone Form: Login Mode */}
                                {!otpSent && !isSignup && (
                                    <form onSubmit={loginForm.handleSubmit((data) => onSendOtp(data.phone))} noValidate className="flex flex-col gap-4">
                                        {/* Phone Field */}
                                        <label
                                            htmlFor="login-phone"
                                            className={`flex flex-col justify-between min-h-[64px] rounded-lg border px-3 pb-2.5 pt-2 bg-transparent transition-colors ${
                                                loginForm.formState.errors.phone
                                                    ? "border-red-500/80 focus-within:border-red-500"
                                                    : "border-[#babab4] dark:border-[#333a2e] focus-within:border-[#d9a441]"
                                            }`}
                                        >
                                            <div className="flex items-center justify-between gap-2 h-[18px]">
                                                <span className="shrink-0 font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907] dark:text-[#ece9dd]">
                                                    Phone Number
                                                </span>
                                                {loginForm.formState.errors.phone?.message && (
                                                    <span className="truncate text-right font-manrope text-[11px] font-medium text-red-500">
                                                        {loginForm.formState.errors.phone.message}
                                                    </span>
                                                )}
                                            </div>
                                            <input
                                                id="login-phone"
                                                type="tel"
                                                autoComplete="tel"
                                                placeholder="+251 91 234 5678 or 0912345678"
                                                disabled={isLoading}
                                                className="h-auto border-0 bg-transparent p-0 font-manrope text-base font-normal leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#ece9dd] placeholder:text-[#babab4] dark:placeholder:text-[#666d60] outline-none disabled:opacity-50"
                                                {...loginForm.register("phone")}
                                            />
                                        </label>

                                         <Button
                                            type="submit"
                                            disabled={isLoading}
                                            className="h-auto min-h-[44px] w-full rounded-[42px] bg-[#d9a441] px-4 py-2 font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-[#d9a441]/90 disabled:opacity-50 cursor-pointer mt-2"
                                        >
                                            {localLoading ? <Spinner className="mr-2" /> : "Send Login Code"}
                                        </Button>
                                    </form>
                                )}

                                {/* OTP Step */}
                                {otpSent && (
                                    <form onSubmit={otpForm.handleSubmit(onVerifyOtp)} className="flex flex-col gap-4">
                                        {/* OTP Field */}
                                        <label
                                            htmlFor="otp"
                                            className="flex flex-col gap-1 rounded-lg border border-[#babab4] dark:border-[#333a2e] px-3 pb-3 pt-2 bg-transparent"
                                        >
                                            <span className="font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907] dark:text-[#ece9dd]">
                                                Verification Code
                                            </span>
                                            <input
                                                id="otp"
                                                type="text"
                                                inputMode="numeric"
                                                maxLength={6}
                                                placeholder="Enter 6-digit code"
                                                disabled={isLoading}
                                                className="h-auto border-0 bg-transparent p-0 font-manrope text-base font-normal leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#ece9dd] placeholder:text-[#babab4] dark:placeholder:text-[#666d60] outline-none disabled:opacity-50 text-center tracking-[0.25em] font-semibold text-lg"
                                                {...otpForm.register("otp")}
                                            />
                                        </label>
                                        {otpForm.formState.errors.otp && (
                                            <p className="px-1 text-xs text-red-500">
                                                {otpForm.formState.errors.otp.message}
                                            </p>
                                        )}

                                        {/* Resend */}
                                        <button
                                            type="button"
                                            disabled={otpCountdown > 0}
                                            onClick={handleResend}
                                            className="self-start font-manrope text-sm font-medium text-[#d9a441] hover:underline disabled:text-[#babab4] dark:disabled:text-[#666d60] disabled:cursor-not-allowed"
                                        >
                                            {otpCountdown > 0
                                                ? `Resend code in ${otpCountdown}s`
                                                : "Resend code"}
                                        </button>

                                        <Button
                                            type="submit"
                                            disabled={isLoading}
                                            className="h-auto min-h-[44px] w-full rounded-[42px] bg-[#d9a441] px-4 py-2 font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-[#d9a441]/90 disabled:opacity-50 cursor-pointer"
                                        >
                                            {localLoading ? <Spinner className="mr-2" /> : (isSignup ? "Create Account & Continue" : "Verify & Sign In")}
                                        </Button>

                                        <button
                                            type="button"
                                            disabled={isLoading}
                                            onClick={() => {
                                                setOtpSent(false);
                                                otpForm.reset();
                                            }}
                                            className="font-manrope text-sm font-medium text-[#7a7a7a] dark:text-[#a0a597] hover:text-[#292907] dark:hover:text-[#ece9dd] disabled:opacity-50 disabled:pointer-events-none"
                                        >
                                            ← Change phone number
                                        </button>
                                    </form>
                                )}

                                {/* Footer Links */}
                                <div className="flex flex-col gap-2 pt-2 border-t border-[#f0f0ea] dark:border-[#2a3624]">
                                    <div className="inline-flex flex-wrap items-center gap-1">
                                        <span className="font-manrope text-center text-sm font-medium leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#a0a597]">
                                            {isSignup ? "Already have an account?" : "Don't have an account?"}
                                        </span>
                                        <Link
                                            href={isSignup ? "/login/phone" : "/login/phone?from=signup"}
                                            className={`font-bricolage text-center text-sm font-semibold leading-5 tracking-[-0.17px] text-[#d9a441] hover:underline ${isLoading ? 'pointer-events-none opacity-50' : ''}`}
                                        >
                                            {isSignup ? "Sign in with Phone" : "Sign up with Phone"}
                                        </Link>
                                    </div>
                                    <div className="inline-flex flex-wrap items-center gap-1">
                                        <span className="font-manrope text-center text-sm font-normal leading-5 tracking-[-0.17px] text-[#7a7a7a] dark:text-[#a0a597]">
                                            Prefer email?
                                        </span>
                                        <Link
                                            href={isSignup ? "/signup" : "/login"}
                                            className={`font-bricolage text-center text-sm font-medium leading-5 tracking-[-0.17px] text-[#292907] dark:text-[#ece9dd] hover:underline ${isLoading ? 'pointer-events-none opacity-50' : ''}`}
                                        >
                                            {isSignup ? "Sign up with Email" : "Sign in with Email"}
                                        </Link>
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

export default function PhoneLoginPage() {
    return (
        <Suspense fallback={
            <main className="flex min-h-screen items-center justify-center bg-[#FAF8F2] dark:bg-[#12160d]">
                <Spinner />
            </main>
        }>
            <PhoneLoginForm />
        </Suspense>
    );
}

