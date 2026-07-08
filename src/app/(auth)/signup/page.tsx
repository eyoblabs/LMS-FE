"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AuthBackground } from "@/components/AuthBackground";
import { useAuthStore } from "../../stores/authStore";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupFormSchema, type SignupFormSchema } from "@/lib/form-validation";
import { Spinner } from "@/components/ui/spinner";

export default function SignUpPage() {
    const router = useRouter();
    const { register: registerUser, isLoading: globalLoading } = useAuthStore();
    const [localLoading, setLocalLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const isLoading = globalLoading || localLoading || isGoogleLoading;

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<SignupFormSchema>({
        resolver: zodResolver(signupFormSchema),
        defaultValues: {
            fullName: "",
            email: "",
            password: "",
            confirmPassword: "",
            agreedToTerms: false,
        },
    });

    const passwordValue = watch("password") || "";
    const hasUppercase = /[A-Z]/.test(passwordValue);
    const hasNumber = /[0-9]/.test(passwordValue);
    const hasSpecial = /[^A-Za-z0-9]/.test(passwordValue);
    const hasMinLength = passwordValue.length >= 8;

    const onSubmit = async (data: SignupFormSchema) => {
        setLocalLoading(true);
        try {
            await registerUser({ name: data.fullName, email: data.email, password: data.password });
            toast.success("Registration successful! Please check your email.");
            // router.push("/verify-email"); // redirect to verification page if needed
            router.push("/dashboard");
        } catch (error: any) {
            const msg = error?.response?.data?.error || error?.message || "Registration failed";
            toast.error(msg);
        } finally {
            setLocalLoading(false);
        }
    };

    const handleGoogleSignUp = () => {
        setIsGoogleLoading(true);
        // TODO: connect Google OAuth
        console.log("Google sign up");
        setTimeout(() => setIsGoogleLoading(false), 2000); // mock loading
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
                                <header className="flex flex-col">
                                    <h1 className="font-bricolage text-[32px] font-semibold leading-10 tracking-[-0.21px] text-black">
                                        Create your account
                                    </h1>
                                    <p className="font-manrope text-lg font-medium leading-6 tracking-[-0.19px] text-black">
                                        Join Gubaye bet and start your learning journey
                                    </p>
                                </header>

                                {/* Form */}
                                <div className="flex flex-col gap-[17px]">
                                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                                        <div className="grid grid-cols-2 gap-4">
                                            {/* Full Name Field */}
                                            <label
                                                htmlFor="fullName"
                                                className="flex flex-col gap-1 rounded-lg border border-[#babab4] px-3 pb-3 pt-2"
                                            >
                                                <span className="font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907]">
                                                    Full Name
                                                </span>
                                                <input
                                                    id="fullName"
                                                    type="text"
                                                    autoComplete="name"
                                                    placeholder="Enter your full name"
                                                    disabled={isLoading}
                                                    className="h-auto border-0 bg-transparent p-0 font-manrope text-sm font-normal leading-5 tracking-[-0.17px] text-[#292907] placeholder:text-[#babab4] outline-none disabled:opacity-50"
                                                    {...register("fullName")}
                                                />
                                            </label>
                                            {errors.fullName && (
                                                <p className="px-1 text-[10px] text-red-500">{errors.fullName.message}</p>
                                            )}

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
                                                <p className="px-1 text-[10px] text-red-500">{errors.email.message}</p>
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
                                                    autoComplete="new-password"
                                                    placeholder="Create a password"
                                                    disabled={isLoading}
                                                    className="h-auto border-0 bg-transparent p-0 font-manrope text-sm font-normal leading-5 tracking-[-0.17px] text-[#292907] placeholder:text-[#babab4] outline-none disabled:opacity-50"
                                                    {...register("password")}
                                                />
                                            </label>
                                            {errors.password && (
                                                <p className="px-1 text-[10px] text-red-500">{errors.password.message}</p>
                                            )}

                                            {/* Confirm Password Field */}
                                            <label
                                                htmlFor="confirmPassword"
                                                className="flex flex-col gap-1 rounded-lg border border-[#babab4] px-3 pb-3 pt-2"
                                            >
                                                <span className="font-manrope text-[12.8px] font-medium leading-[17px] tracking-[-0.13px] text-[#292907]">
                                                    Confirm Password
                                                </span>
                                                <input
                                                    id="confirmPassword"
                                                    type="password"
                                                    autoComplete="new-password"
                                                    placeholder="Confirm your password"
                                                    disabled={isLoading}
                                                    className="h-auto border-0 bg-transparent p-0 font-manrope text-sm font-normal leading-5 tracking-[-0.17px] text-[#292907] placeholder:text-[#babab4] outline-none disabled:opacity-50"
                                                    {...register("confirmPassword")}
                                                />
                                            </label>
                                            {errors.confirmPassword && (
                                                <p className="px-1 text-[10px] text-red-500">{errors.confirmPassword.message}</p>
                                            )}
                                        </div>

                                        {/* Password Criteria */}
                                        <div className="flex flex-wrap gap-x-4 gap-y-1 font-manrope text-[11px] font-medium text-[#7a7a7a]">
                                            <span className={`transition-colors ${hasUppercase ? 'text-green-600' : ''}`}>• At least 1 uppercase letter</span>
                                            <span className={`transition-colors ${hasNumber ? 'text-green-600' : ''}`}>• At least 1 number</span>
                                            <span className={`transition-colors ${hasSpecial ? 'text-green-600' : ''}`}>• At least 1 special character</span>
                                            <span className={`transition-colors ${hasMinLength ? 'text-green-600' : ''}`}>• Minimum 8 characters</span>
                                        </div>

                                        {/* Terms & Conditions */}
                                        <label className="flex items-center gap-3 cursor-pointer">
                                            <div className="relative flex items-center justify-center">
                                                <input
                                                    type="checkbox"
                                                    className="peer h-5 w-5 appearance-none rounded-[4px] border border-[#babab4] bg-transparent checked:border-[#d9a441] checked:bg-[#d9a441] focus:outline-none"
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
                                            <span className="font-manrope text-[14px] leading-tight text-[#292907]">
                                                I agree to the <Link href="#" className="font-semibold underline">Terms and Services</Link>
                                            </span>
                                        </label>
                                        {errors.agreedToTerms && (
                                            <p className="text-[10px] text-red-500">{errors.agreedToTerms.message}</p>
                                        )}

                                        {/* Buttons */}
                                        <div className="flex flex-col items-center gap-1">
                                            <Button
                                                type="submit"
                                                disabled={isLoading}
                                                className="h-auto min-h-[53px] w-full rounded-[42px] bg-[#d9a441] px-4 py-[15px] font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-[#d9a441]/90 disabled:opacity-50 cursor-pointer"
                                            >
                                                {localLoading ? <Spinner className="mr-2" /> : "CREATE ACCOUNT"}
                                            </Button>

                                            <div className="font-manrope text-center text-xs font-bold leading-normal tracking-[-0.17px] text-[#292907]">
                                                OR
                                            </div>

                                            <Button
                                                type="button"
                                                variant="outline"
                                                disabled={isLoading}
                                                onClick={handleGoogleSignUp}
                                                className="h-auto min-h-[53px] w-full rounded-[42px] border border-[#babab4] bg-white px-4 py-[15px] font-sans text-sm font-medium leading-5 text-[#292907] hover:bg-white disabled:opacity-50 cursor-pointer"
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

                                    {/* Login Link */}
                                    <div className="inline-flex flex-wrap items-center gap-1">
                                        <span className="font-manrope text-center text-sm font-bold leading-5 tracking-[-0.17px] text-[#292907]">
                                            Already have an account?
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