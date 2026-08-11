import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Footer = () => {
    return (
        <footer className="relative w-full overflow-hidden bg-[#292907] pt-16 md:pt-24">
            {/* Background grid pattern */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-0 flex h-full items-start justify-center overflow-hidden opacity-10">
                <Image
                    src="/assets/bg--mask-group-1.png"
                    alt=""
                    width={1280}
                    height={400}
                    aria-hidden="true"
                    className="w-full max-w-7xl object-cover"
                />
            </div>

            <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8">

                {/* CTA Section */}
                <div className="flex flex-col lg:flex-row justify-between items-center w-full mb-28 gap-10 lg:gap-0 mt-8">
                    {/* Left CTA */}
                    <div className="flex flex-col items-start gap-6 w-full lg:w-1/2">
                        <h2 className="font-bricolage text-[36px] font-bold leading-[1.2] tracking-[-1px] text-white md:text-[44px]">
                            Begin Your <span className="text-[#D9A441]">Orthodox</span><br />
                            Learning Journey Today.
                        </h2>

                        <div className="flex flex-col gap-4 mt-2">
                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="h-6 w-6 fill-white text-[#292907]" />
                                <span className="font-manrope text-white text-[15px]">Expert Teachers</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="h-6 w-6 fill-white text-[#292907]" />
                                <span className="font-manrope text-white text-[15px]">Quality Courses</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="h-6 w-6 fill-white text-[#292907]" />
                                <span className="font-manrope text-white text-[15px]">Recognized certificates</span>
                            </div>
                        </div>
                    </div>

                    {/* Right CTA */}
                    <div className="flex flex-col items-center lg:items-end gap-6 w-full lg:w-1/2">
                        <h3 className="font-bricolage text-[28px] font-bold text-white mb-2 text-center lg:text-right">
                            <span className="text-[#D9A441]">Knowledge . Faith . Tradition</span><br />
                            All In One Place
                        </h3>

                        <div className="flex flex-col items-center sm:items-start w-full sm:w-[380px] gap-4">
                            {/* Explore Our Courses - Filled */}
                            <Button
                                className="group relative flex h-[52px] w-full sm:w-[380px] cursor-pointer items-center justify-center overflow-hidden rounded-[50px] bg-[#D9A441] pl-6 pr-14 font-manrope text-[13px] font-bold tracking-wider text-white transition-all duration-700 ease-in-out hover:bg-[#c49237] sm:hover:w-[400px]"
                            >
                                <span className="relative z-10">EXPLORE OUR COURSES</span>
                                <div className="absolute right-[6px] top-[6px] z-10 flex h-[40px] w-[40px] items-center justify-center rounded-full transition-all duration-700 ease-in-out group-hover:rotate-45">
                                    <Image src="/icons/icon-21.svg" alt="Arrow" width={40} height={40} />
                                </div>
                            </Button>

                            {/* Explore Our Programs - Outlined */}
                            <Button
                                variant="outline"
                                className="group relative flex h-[52px] w-full sm:w-[380px] cursor-pointer items-center justify-center overflow-hidden rounded-[50px] border border-white/40 bg-transparent pl-6 pr-14 font-manrope text-[13px] font-bold tracking-wider text-white transition-all duration-700 ease-in-out hover:border-white/80 hover:bg-transparent hover:text-white sm:hover:w-[400px]"
                            >
                                <span className="relative z-10">EXPLORE OUR PROGRAMS</span>
                                <div className="absolute right-[6px] top-[6px] z-10 flex h-[40px] w-[40px] items-center justify-center rounded-full transition-all duration-700 ease-in-out group-hover:rotate-45">
                                    <Image src="/icons/icon-21.svg" alt="Arrow" width={40} height={40} />
                                </div>
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Main Footer Links */}
                <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-0 pb-20">
                    {/* Brand Info */}
                    <div className="flex flex-col max-w-sm">
                        <div className="flex items-center gap-3 mb-6">
                            <Image src="/icons/logo.svg" alt="Gubaye Bet Logo" width={48} height={48} />
                            <h2 className="font-bricolage text-[36px] md:text-[44px] font-bold text-white tracking-[-1px]">Gubaye Bet</h2>
                        </div>
                        <p className="font-manrope text-[15px] text-[#c4c4b5] leading-relaxed pr-8">
                            Preserving Orthodox wisdom through modern digital learning
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-16">
                        <div className="flex flex-col gap-4">
                            <h4 className="font-manrope text-[16px] font-bold text-white mb-2">Quick link</h4>
                            <Link href="/" className="font-manrope text-[13px] text-[#c4c4b5] hover:text-white transition-colors">HOME</Link>
                            <Link href="#" className="font-manrope text-[13px] text-[#c4c4b5] hover:text-white transition-colors">ABOUT</Link>
                            <Link href="#" className="font-manrope text-[13px] text-[#c4c4b5] hover:text-white transition-colors">CONTACT US</Link>
                        </div>

                        <div className="flex flex-col gap-4">
                            <h4 className="font-manrope text-[16px] font-bold text-white mb-2">Explore</h4>
                            <Link href="#" className="font-manrope text-[13px] text-[#c4c4b5] hover:text-white transition-colors">PROGRAMS</Link>
                            <Link href="#" className="font-manrope text-[13px] text-[#c4c4b5] hover:text-white transition-colors">COURSES</Link>
                            <Link href="#" className="font-manrope text-[13px] text-[#c4c4b5] hover:text-white transition-colors">FAQ</Link>
                        </div>

                        <div className="flex flex-col gap-4 col-span-2 md:col-span-1">
                            <h4 className="font-manrope text-[16px] font-bold text-white mb-2">Support</h4>
                            <Link href="#" className="font-manrope text-[13px] text-[#c4c4b5] hover:text-white transition-colors">PRIVACY POLICY</Link>
                            <Link href="#" className="font-manrope text-[13px] text-[#c4c4b5] hover:text-white transition-colors">TERMS & CONDITION</Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Bottom Wrapper with solid background to hide grid */}
            <div className="relative z-10 w-full bg-[#292907]">
                <div className="mx-auto flex w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8 pb-8">
                    {/* Footer Bottom */}
                    <div className="flex flex-col sm:flex-row items-center justify-between py-6 border-t border-white/40 gap-4">
                        <p className="font-manrope text-[13px] text-[#c4c4b5]">
                            ©2026 Gubaye bet All rights reserved.
                        </p>
                        {/* Social Links */}
                        <div className="flex items-center gap-3">
                            <a
                                href="https://t.me/gubayie"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Telegram"
                                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#c4c4b5] hover:text-white hover:bg-[#26A5E4] transition-all duration-300"
                            >
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.54 3.69-.52.36-1 .54-1.42.53-.47-.01-1.37-.26-2.03-.48-.82-.27-1.47-.42-1.42-.88.03-.24.37-.49 1.02-.75 3.99-1.74 6.66-2.88 8.01-3.44 3.81-1.59 4.6-1.87 5.12-1.88.11 0 .37.03.54.18.14.12.18.28.2.45-.02.07-.02.16-.04.29z" />
                                </svg>
                            </a>
                            <a
                                href="https://www.youtube.com/@birhanzetabor"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="YouTube"
                                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#c4c4b5] hover:text-white hover:bg-[#FF0000] transition-all duration-300"
                            >
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                </svg>
                            </a>
                            <a
                                href="https://web.facebook.com/Theotokos.dt"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#c4c4b5] hover:text-white hover:bg-[#1877F2] transition-all duration-300"
                            >
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                            </a>
                            <a
                                href="https://tiktok.com/@ztabor60"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="TikTok"
                                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#c4c4b5] hover:text-white hover:bg-[#2c2325] transition-all duration-300"
                            >
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.96-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.29-2.61.76-5.32 2.76-7.03 1.72-1.49 4.03-2.22 6.27-1.96.01 1.41.01 2.82 0 4.23-1.01-.13-2.05.08-2.91.64-1.14.71-1.81 2.04-1.74 3.37.04 1.25.75 2.42 1.83 3.01.99.55 2.19.61 3.2.19 1.13-.44 1.97-1.47 2.17-2.67.09-.64.08-1.3.08-1.95V.02z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};
