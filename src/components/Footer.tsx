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
                        <Image
                            src="/icons/all-social--link.svg"
                            alt="Social Links"
                            width={92}
                            height={24}
                            className="cursor-pointer opacity-80 hover:opacity-100 transition-opacity"
                        />
                    </div>
                </div>
            </div>
        </footer>
    );
};
