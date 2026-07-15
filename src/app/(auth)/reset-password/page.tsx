"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AuthBackground } from "@/components/AuthBackground";
import { useAuthStore } from "@/stores/authStore";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

export default function ResetPasswordPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const emailFromParams = searchParams.get("email") ?? "";

    const { confirmPasswordReset, isLoading: globalLoading } = useAuthStore();
    const [localLoading, setLocalLoading] = useState(false);
    const isLoading = globalLoading || localLoading;

    const [email, setEmail] = useState(emailFromParams);
    const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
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

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};
        if (!email) newErrors.email = "Email is required";
        const otpCode = otp.join("");
        if (otpCode.length !== 6) newErrors.otp = "Enter the full 6-digit code";
        if (!hasMinLength || !hasUppercase || !hasNumber || !hasSpecial) {
            newErrors.password = "Password does not meet requirements";
        }
        if (password !== confirmPassword) {
            newErrors.confirmPassword = "Passwords don't match";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        setLocalLoading(true);
        try {
            await confirmPasswordReset({
                email,
                otp: otp.join(""),
                password,
                confirmPassword,
            });
            toast.success("Password reset successfully! Please log in.");
            router.push("/login");
        } catch (error: any) {
            const msg = error?.response?.data?.error || error?.message || "Password reset failed";
            toast.error(msg);
        } finally {
            setLocalLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-[#f5f5f0] p-4 relative">
            <AuthBackground />
            <section className="mx-auto grid w-full max-w-[960px] grid-cols-1 overflow-hidden rounded-[17px] bg-white shadow-lg md:grid-cols-2 md:h-[638px] relative z-10">
                {/* Left Side — Form */}
                <div className="flex flex-col overflow-y-auto bg-white px-6 pb-10 pt-6 md:px-[18px] md:pb-8 md:pt-[18px] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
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
                                <header className="flex flex-col gap-2">
                                    <h1 className="font-bricolage text-[32px] font-semibold leading-10 tracking-[-0.21px] text-black">
                                        Reset your password
                                    </h1>
                                    <p className="font-manrope text-base font-medium leading-6 tracking-[-0.19px] text-[#575757]">
                                        Enter the code we sent to <span className="font-semibold text-[#292907]">{email || "your email"}</span> along with your new password.
                                    </p>
                                </header>

                                {/* Form */}
                                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                                    {/* Email (hidden if pre-filled) */}
                                    {!emailFromParams && (
                                        <div className="flex flex-col gap-1">
                                            <label
                                                htmlFor="reset-email"
                                                className="flex flex-col gap-1 rounded-lg border border-[#babab4] px-3 pb-3 pt-2 transition-colors focus-within:border-[#d9a441]"
                                            >
                                                <span className="font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907]">
                                                    Email
                                                </span>
                                                <input
                                                    id="reset-email"
                                                    type="email"
                                                    autoComplete="email"
                                                    placeholder="Enter your email"
                                                    disabled={isLoading}
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    className="h-auto border-0 bg-transparent p-0 font-manrope text-sm font-normal leading-5 tracking-[-0.17px] text-[#292907] placeholder:text-[#babab4] outline-none disabled:opacity-50"
                                                />
                                            </label>
                                            {errors.email && <p className="px-1 text-xs text-red-500">{errors.email}</p>}
                                        </div>
                                    )}

                                    {/* OTP Inputs */}
                                    <div className="flex flex-col gap-3">
                                        <span className="font-manrope text-sm font-medium text-[#292907]">
                                            Reset Code
                                        </span>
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
                                                    className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#babab4] bg-transparent text-center font-bricolage text-2xl font-semibold text-[#292907] outline-none transition-colors focus:border-[#d9a441] focus:ring-2 focus:ring-[#d9a441]/20 disabled:opacity-50"
                                                    aria-label={`Digit ${index + 1}`}
                                                />
                                            ))}
                                        </div>
                                        {errors.otp && <p className="px-1 text-xs text-red-500">{errors.otp}</p>}
                                    </div>

                                    {/* New Password */}
                                    <div className="flex flex-col gap-1">
                                        <label
                                            htmlFor="new-password"
                                            className="flex flex-col gap-1 rounded-lg border border-[#babab4] px-3 pb-3 pt-2 transition-colors focus-within:border-[#d9a441]"
                                        >
                                            <span className="font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907]">
                                                New Password
                                            </span>
                                            <input
                                                id="new-password"
                                                type="password"
                                                autoComplete="new-password"
                                                placeholder="Enter new password"
                                                disabled={isLoading}
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                className="h-auto border-0 bg-transparent p-0 font-manrope text-sm font-normal leading-5 tracking-[-0.17px] text-[#292907] placeholder:text-[#babab4] outline-none disabled:opacity-50"
                                            />
                                        </label>
                                        {errors.password && <p className="px-1 text-xs text-red-500">{errors.password}</p>}
                                    </div>

                                    {/* Confirm Password */}
                                    <div className="flex flex-col gap-1">
                                        <label
                                            htmlFor="confirm-password"
                                            className="flex flex-col gap-1 rounded-lg border border-[#babab4] px-3 pb-3 pt-2 transition-colors focus-within:border-[#d9a441]"
                                        >
                                            <span className="font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907]">
                                                Confirm New Password
                                            </span>
                                            <input
                                                id="confirm-password"
                                                type="password"
                                                autoComplete="new-password"
                                                placeholder="Confirm new password"
                                                disabled={isLoading}
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                className="h-auto border-0 bg-transparent p-0 font-manrope text-sm font-normal leading-5 tracking-[-0.17px] text-[#292907] placeholder:text-[#babab4] outline-none disabled:opacity-50"
                                            />
                                        </label>
                                        {errors.confirmPassword ? (
                                            <p className="px-1 text-xs text-red-500">{errors.confirmPassword}</p>
                                        ) : showPasswordMismatch ? (
                                            <p className="px-1 text-xs text-red-500">Passwords do not match</p>
                                        ) : null}
                                    </div>

                                    {/* Password Criteria */}
                                    <div className="flex flex-wrap gap-x-4 gap-y-1 font-manrope text-[11px] font-medium text-[#7a7a7a]">
                                        <span className={`transition-colors ${hasUppercase ? 'text-green-600' : ''}`}>• At least 1 uppercase letter</span>
                                        <span className={`transition-colors ${hasNumber ? 'text-green-600' : ''}`}>• At least 1 number</span>
                                        <span className={`transition-colors ${hasSpecial ? 'text-green-600' : ''}`}>• At least 1 special character</span>
                                        <span className={`transition-colors ${hasMinLength ? 'text-green-600' : ''}`}>• Minimum 8 characters</span>
                                    </div>

                                    {/* Submit Button */}
                                    <Button
                                        type="submit"
                                        disabled={isLoading}
                                        className="h-auto min-h-[53px] w-full rounded-[42px] bg-[#d9a441] px-4 py-[15px] font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-[#d9a441]/90 disabled:opacity-50 cursor-pointer"
                                    >
                                        {localLoading ? <Spinner className="mr-2" /> : "RESET PASSWORD"}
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
