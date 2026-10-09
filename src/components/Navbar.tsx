"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { Menu, LogOut, Settings, LayoutDashboard, Globe, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose, } from "@/components/ui/sheet";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { useIsMobile } from "@/hooks/use-mobile";
import { navItems } from "@/data/data";
import Link from "next/link";
import { useAuthStore } from "@/stores/authStore";
import { useTheme } from "next-themes";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LangToggle } from "@/components/LangToggle";
import { useI18n, type TranslationKey } from "@/i18n";
import { getHomePathForRole, ROLE_HOME_PATHS, type AppRole } from "@/lib/auth/roleRouting";

const NAV_LABEL_KEY: Record<string, TranslationKey> = {
    "/about": "landing.nav.about",
    "/programs": "landing.nav.programs",
    "/courses": "landing.nav.courses",
    "/contact": "landing.nav.contact",
};

const THEME_LABEL_KEY: Record<string, TranslationKey> = {
    light: "landing.nav.light",
    dark: "landing.nav.dark",
    system: "landing.nav.system",
};

function getInitials(name: string | undefined): string {
    if (!name) return "U";
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return parts[0][0]?.toUpperCase() ?? "U";
}

export const Navbar = () => {
    const isMobile = useIsMobile();
    const router = useRouter();
    const pathname = usePathname();
    const [sheetOpen, setSheetOpen] = useState(false);
    const { language, setLanguage, t } = useI18n();
    const { theme, setTheme, resolvedTheme } = useTheme();
    const { isAuthenticated, fetchCurrentUser, user, logout } = useAuthStore();

    const getDashboardTarget = () => {
        if (!isAuthenticated) return "/login";
        if (user?.role && (user.role as AppRole) in ROLE_HOME_PATHS) {
            return ROLE_HOME_PATHS[user.role as AppRole];
        }
        return getHomePathForRole(user?.role) || "/dashboard";
    };

    useEffect(() => {
        fetchCurrentUser();
    }, [fetchCurrentUser]);

    const handleNavClick = (href: string) => {
        if (href.startsWith("/#")) {
            const el = document.getElementById(href.substring(2));
            if (el) el.scrollIntoView({ behavior: "smooth" });
            else router.push(href);
        } else {
            router.push(href);
        }
    };

    return (
        <header className="sticky top-0 z-50 pointer-events-none">
            <div className="mx-auto flex w-full max-w-[1728px] items-start justify-center px-4 pt-4 pb-0 sm:px-6 lg:px-8 lg:pt-5 pointer-events-auto">

                {/* Desktop Nav */}
                {!isMobile && (
                    <nav
                        aria-label={t("landing.nav.primaryLabel")}
                        className="sticky top-4 z-50 inline-flex items-center justify-center gap-6 rounded-[80px] border border-solid border-[#e7e6e6] bg-white/95 backdrop-blur px-1 py-1 dark:border-[#333a2e] dark:bg-[#1b2018]/95"
                    >
                        <div className="inline-flex items-center justify-center gap-[24.01px]">
                            <Link href="/">
                                <Image
                                    src="/assets/logo.png"
                                    alt={t("landing.nav.logoAlt")}
                                    width={48}
                                    height={48}
                                    className="rounded-full bg-[#282906]"
                                    priority
                                />
                            </Link>
                            {navItems.map((item) => {
                                const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== "/");
                                return (
                                    <Button
                                        key={item.label}
                                        variant="ghost"
                                        data-testid={`nav-link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                                        onClick={() => handleNavClick(item.href)}
                                        className={`h-auto rounded-[40px] px-4 py-2.5 font-sans text-base font-medium leading-5.5 tracking-normal hover:bg-transparent ${isActive ? 'text-[#d9a441]' : 'text-[#292907] hover:text-[#d9a441] dark:text-[#ece9dd] dark:hover:text-[#d9a441]'
                                            }`}
                                    >
                                        {t(NAV_LABEL_KEY[item.href] ?? "landing.nav.about")}
                                    </Button>
                                );
                            })}

                            {!isAuthenticated && (
                                <div className="flex items-center gap-1 border-l border-border pl-2 ml-2">
                                    <LangToggle />
                                    <ThemeToggle />
                                </div>
                            )}

                            {isAuthenticated ? (
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <button
                                            type="button"
                                            data-testid="nav-profile"
                                            className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#d9a441] to-[#c4902d] font-manrope text-[13px] font-bold text-white shadow-md ring-2 ring-[#d9a441]/30 transition-all duration-300 hover:scale-105 hover:ring-[#d9a441]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9a441] dark:from-[#D9A441] dark:to-[#a87c28] dark:ring-[#D9A441]/20 dark:hover:ring-[#D9A441]/50 overflow-hidden"
                                            aria-label={t("landing.nav.profileMenu")}
                                        >
                                            {user?.avatarUrl || user?.avatar ? (
                                                <Image
                                                    src={user.avatarUrl || user.avatar!}
                                                    alt={user.name || t("landing.nav.userProfile")}
                                                    fill
                                                    unoptimized
                                                    className="object-cover rounded-full"
                                                />
                                            ) : (
                                                getInitials(user?.name)
                                            )}
                                        </button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent
                                        align="end"
                                        sideOffset={10}
                                        className="z-50 w-64 rounded-2xl border border-[#e7e6e6] bg-white/98 p-1.5 shadow-xl backdrop-blur-sm dark:border-[#333a2e] dark:bg-[#1e2014]/98"
                                    >
                                        <div className="flex items-center gap-3 border-b border-[#e7e6e6] px-3.5 py-3 dark:border-[#333a2e]">
                                            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d9a441] to-[#c4902d] font-manrope text-xs font-bold text-white overflow-hidden ring-1 ring-[#d9a441]/30">
                                                {user?.avatarUrl || user?.avatar ? (
                                                    <Image
                                                        src={user.avatarUrl || user.avatar!}
                                                        alt={user.name || t("landing.nav.user")}
                                                        fill
                                                        unoptimized
                                                        className="object-cover rounded-full"
                                                    />
                                                ) : (
                                                    getInitials(user?.name)
                                                )}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate font-bricolage text-sm font-bold text-[#292907] dark:text-[#f7f5ee]">
                                                    {user?.name || t("landing.nav.user")}
                                                </p>
                                                <p className="truncate font-manrope text-[11px] text-[#77785e] dark:text-[#a8a892]">
                                                    {user?.email || t("landing.nav.signedIn")}
                                                </p>
                                                {user?.role && (
                                                    <span className="inline-block mt-0.5 rounded-full bg-[#d9a441]/15 px-2 py-0.5 font-manrope text-[10px] font-semibold text-[#8a6519] dark:text-[#e5b85e] uppercase tracking-wide">
                                                        {user.role}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="py-1">
                                            <DropdownMenuItem
                                                onClick={() => router.push(getDashboardTarget())}
                                                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 font-manrope text-[13px] font-medium text-[#292907] transition-colors hover:bg-[#f5f1e7] focus:bg-[#f5f1e7] dark:text-[#ece9dd] dark:hover:bg-[#2a2e1f] dark:focus:bg-[#2a2e1f]"
                                            >
                                                <LayoutDashboard className="h-4 w-4 text-[#b48425] dark:text-[#e5b85e]" strokeWidth={1.8} />
                                                <span>{t("landing.nav.dashboard")}</span>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                onClick={() => router.push("/dashboard/settings")}
                                                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 font-manrope text-[13px] font-medium text-[#292907] transition-colors hover:bg-[#f5f1e7] focus:bg-[#f5f1e7] dark:text-[#ece9dd] dark:hover:bg-[#2a2e1f] dark:focus:bg-[#2a2e1f]"
                                            >
                                                <Settings className="h-4 w-4 text-[#b48425] dark:text-[#e5b85e]" strokeWidth={1.8} />
                                                <span>{t("landing.nav.settings")}</span>
                                            </DropdownMenuItem>
                                        </div>
                                        <div className="py-1">
                                            <DropdownMenuSub>
                                                <DropdownMenuSubTrigger className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 font-manrope text-[13px] font-medium text-[#292907] transition-colors hover:bg-[#f5f1e7] focus:bg-[#f5f1e7] dark:text-[#ece9dd] dark:hover:bg-[#2a2e1f] dark:focus:bg-[#2a2e1f]">
                                                    <Globe className="h-4 w-4 text-[#b48425] dark:text-[#e5b85e]" strokeWidth={1.8} />
                                                    <span>{t("landing.nav.language")}</span>
                                                </DropdownMenuSubTrigger>
                                                <DropdownMenuSubContent className="z-50 w-36 rounded-xl border border-[#e7e6e6] bg-white/98 p-1.5 shadow-xl backdrop-blur-sm dark:border-[#333a2e] dark:bg-[#1e2014]/98">
                                                    <DropdownMenuItem
                                                        onClick={() => setLanguage("en")}
                                                        className="cursor-pointer rounded-lg px-3 py-2 font-manrope text-[13px] text-[#292907] hover:bg-[#f5f1e7] focus:bg-[#f5f1e7] dark:text-[#ece9dd] dark:hover:bg-[#2a2e1f] dark:focus:bg-[#2a2e1f]"
                                                    >
                                                        {t("lang.englishNative")} {language === "en" && "✓"}
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem
                                                        onClick={() => setLanguage("am")}
                                                        className="cursor-pointer rounded-lg px-3 py-2 font-manrope text-[13px] text-[#292907] hover:bg-[#f5f1e7] focus:bg-[#f5f1e7] dark:text-[#ece9dd] dark:hover:bg-[#2a2e1f] dark:focus:bg-[#2a2e1f]"
                                                    >
                                                        {t("lang.amharicNative")} {language === "am" && "✓"}
                                                    </DropdownMenuItem>
                                                </DropdownMenuSubContent>
                                            </DropdownMenuSub>
                                            <DropdownMenuSub>
                                                <DropdownMenuSubTrigger className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 font-manrope text-[13px] font-medium text-[#292907] transition-colors hover:bg-[#f5f1e7] focus:bg-[#f5f1e7] dark:text-[#ece9dd] dark:hover:bg-[#2a2e1f] dark:focus:bg-[#2a2e1f]">
                                                    {resolvedTheme === "dark" ? (
                                                        <Moon className="h-4 w-4 text-[#b48425] dark:text-[#e5b85e]" strokeWidth={1.8} />
                                                    ) : (
                                                        <Sun className="h-4 w-4 text-[#b48425] dark:text-[#e5b85e]" strokeWidth={1.8} />
                                                    )}
                                                    <span>{t("landing.nav.theme")}</span>
                                                </DropdownMenuSubTrigger>
                                                <DropdownMenuSubContent className="z-50 w-36 rounded-xl border border-[#e7e6e6] bg-white/98 p-1.5 shadow-xl backdrop-blur-sm dark:border-[#333a2e] dark:bg-[#1e2014]/98">
                                                    <DropdownMenuRadioGroup
                                                        value={theme}
                                                        onValueChange={(value) => setTheme(value)}
                                                    >
                                                        <DropdownMenuRadioItem value="light" className="cursor-pointer rounded-lg px-3 py-2 font-manrope text-[13px] text-[#292907] hover:bg-[#f5f1e7] focus:bg-[#f5f1e7] dark:text-[#ece9dd] dark:hover:bg-[#2a2e1f] dark:focus:bg-[#2a2e1f]">
                                                            {t("landing.nav.light")}
                                                        </DropdownMenuRadioItem>
                                                        <DropdownMenuRadioItem value="dark" className="cursor-pointer rounded-lg px-3 py-2 font-manrope text-[13px] text-[#292907] hover:bg-[#f5f1e7] focus:bg-[#f5f1e7] dark:text-[#ece9dd] dark:hover:bg-[#2a2e1f] dark:focus:bg-[#2a2e1f]">
                                                            {t("landing.nav.dark")}
                                                        </DropdownMenuRadioItem>
                                                        <DropdownMenuRadioItem value="system" className="cursor-pointer rounded-lg px-3 py-2 font-manrope text-[13px] text-[#292907] hover:bg-[#f5f1e7] focus:bg-[#f5f1e7] dark:text-[#ece9dd] dark:hover:bg-[#2a2e1f] dark:focus:bg-[#2a2e1f]">
                                                            {t("landing.nav.system")}
                                                        </DropdownMenuRadioItem>
                                                    </DropdownMenuRadioGroup>
                                                </DropdownMenuSubContent>
                                            </DropdownMenuSub>
                                        </div>
                                        <DropdownMenuSeparator className="my-1 border-t border-[#e7e6e6] dark:border-[#333a2e]" />
                                        <DropdownMenuItem
                                            onClick={async () => {
                                                await logout();
                                                router.push("/");
                                            }}
                                            className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 font-manrope text-[13px] font-medium text-red-600 transition-colors hover:bg-red-50 focus:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/20 dark:focus:bg-red-950/20"
                                        >
                                            <LogOut className="h-4 w-4" strokeWidth={1.8} />
                                            <span>{t("landing.nav.logout")}</span>
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            ) : (
                                <Button
                                    data-testid="nav-login"
                                    onClick={() => router.push("/login")}
                                    className="group relative flex h-13 cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-[50px] border border-[#282906] bg-[#282906] pl-6 pr-1.5 font-sans text-base font-medium text-white transition-colors duration-500 hover:text-[#282906]"
                                >
                                    <span
                                        className="pointer-events-none absolute inset-y-1.25 right-1.25 w-10 rounded-full bg-[#FCFAF5] transition-[width] duration-700 ease-in-out group-hover:w-[calc(100%-12px)]"
                                    />
                                    <span className="relative z-10">{t("landing.nav.login")}</span>
                                    <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full">
                                        <Image
                                            src="/icons/icon-14.svg"
                                            alt="Arrow Right"
                                            width={40}
                                            height={40}
                                            className="block"
                                        />
                                    </div>
                                </Button>
                            )}
                        </div>
                    </nav>
                )}

                {/* Mobile Nav */}
                {isMobile && (
                    <div className="flex w-full items-center justify-between">
                        <Image
                            src="/assets/logo.png"
                            alt={t("landing.nav.logoAlt")}
                            width={48}
                            height={48}
                            className="rounded-full bg-[#282906] cursor-pointer"
                            priority
                            onClick={() => router.push('/')}
                        />
                        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                            <SheetTrigger
                                render={<Button variant="ghost" size="icon" aria-label={t("landing.nav.openMenu")} />}
                            >
                                <Menu className="h-6 w-6" />
                            </SheetTrigger>
                            <SheetContent side="right" className="w-70">
                                <nav className="mt-8 flex flex-col gap-4">
                                    {navItems.map((item) => {
                                        const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== "/");
                                        return (
                                            <SheetClose
                                                key={item.label}
                                                render={
                                                    <Button
                                                        variant="ghost"
                                                        className={`justify-start text-base ${isActive ? 'text-[#d9a441]' : 'text-[#292907] dark:text-[#ece9dd]'}`}
                                                        onClick={() => handleNavClick(item.href)}
                                                    />
                                                }
                                            >
                                                {t(NAV_LABEL_KEY[item.href] ?? "landing.nav.about")}
                                            </SheetClose>
                                        );
                                    })}

                                    {!isAuthenticated && (
                                        <div className="flex items-center gap-4 mt-2 mb-2">
                                            <LangToggle />
                                            <ThemeToggle />
                                        </div>
                                    )}

                                    {isAuthenticated ? (
                                        <>
                                            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#e7e6e6] bg-[#fbf9f4] px-4 py-3 dark:border-[#333a2e] dark:bg-[#222208]">
                                                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#d9a441] to-[#c4902d] font-manrope text-sm font-bold text-white overflow-hidden ring-1 ring-[#d9a441]/30">
                                                    {user?.avatarUrl || user?.avatar ? (
                                                        <Image
                                                            src={user.avatarUrl || user.avatar!}
                                                            alt={user.name || t("landing.nav.user")}
                                                            fill
                                                            unoptimized
                                                            className="object-cover rounded-full"
                                                        />
                                                    ) : (
                                                        getInitials(user?.name)
                                                    )}
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="truncate font-bricolage text-sm font-bold text-[#292907] dark:text-[#f7f5ee]">{user?.name}</p>
                                                    <p className="truncate font-manrope text-[11px] text-[#77785e] dark:text-[#a8a892]">{user?.email}</p>
                                                    {user?.role && (
                                                        <span className="inline-block mt-0.5 rounded-full bg-[#d9a441]/15 px-2 py-0.5 font-manrope text-[10px] font-semibold text-[#8a6519] dark:text-[#e5b85e] uppercase tracking-wide">
                                                            {user.role}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="mt-3 flex flex-col gap-2 rounded-2xl border border-[#e7e6e6] bg-[#fbf9f4] px-4 py-3 dark:border-[#333a2e] dark:bg-[#222208]">
                                                <div className="flex items-center gap-3">
                                                    <Globe className="h-4 w-4 text-[#b48425] dark:text-[#e5b85e]" strokeWidth={1.8} />
                                                    <button
                                                        onClick={() => setLanguage("en")}
                                                        className={`flex-1 rounded-lg px-3 py-2 text-left font-manrope text-sm transition-colors ${language === "en" ? "bg-[#d9a441] text-[#292907]" : "bg-transparent text-[#292907] hover:bg-[#f5f1e7] dark:text-[#ece9dd] dark:hover:bg-[#2a2e1f]"}`}
                                                    >
                                                        {t("lang.englishNative")} {language === "en" && "✓"}
                                                    </button>
                                                    <button
                                                        onClick={() => setLanguage("am")}
                                                        className={`flex-1 rounded-lg px-3 py-2 text-left font-manrope text-sm transition-colors ${language === "am" ? "bg-[#d9a441] text-[#292907]" : "bg-transparent text-[#292907] hover:bg-[#f5f1e7] dark:text-[#ece9dd] dark:hover:bg-[#2a2e1f]"}`}
                                                    >
                                                        {t("lang.amharicNative")} {language === "am" && "✓"}
                                                    </button>
                                                </div>
                                                <div className="flex items-center gap-3 border-t border-[#e7e6e6] pt-2 dark:border-[#333a2e]">
                                                    {resolvedTheme === "dark" ? (
                                                        <Moon className="h-4 w-4 text-[#b48425] dark:text-[#e5b85e]" strokeWidth={1.8} />
                                                    ) : (
                                                        <Sun className="h-4 w-4 text-[#b48425] dark:text-[#e5b85e]" strokeWidth={1.8} />
                                                    )}
                                                    {(["light", "dark", "system"] as const).map((mode) => (
                                                        <button
                                                            key={mode}
                                                            onClick={() => setTheme(mode)}
                                                            className={`flex-1 rounded-lg px-3 py-2 text-left font-manrope text-sm capitalize transition-colors ${theme === mode ? "bg-[#d9a441] text-[#292907]" : "bg-transparent text-[#292907] hover:bg-[#f5f1e7] dark:text-[#ece9dd] dark:hover:bg-[#2a2e1f]"}`}
                                                        >
                                                            {t(THEME_LABEL_KEY[mode])}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            <SheetClose
                                                render={
                                                    <Button
                                                        variant="ghost"
                                                        className="mt-2 justify-start gap-3 text-base text-[#292907] dark:text-[#ece9dd]"
                                                        onClick={() => router.push(getDashboardTarget())}
                                                    />
                                                }
                                            >
                                                <LayoutDashboard className="h-4 w-4 text-[#b48425] dark:text-[#e5b85e]" strokeWidth={1.8} />
                                                {t("landing.nav.dashboard")}
                                            </SheetClose>
                                            <SheetClose
                                                render={
                                                    <Button
                                                        variant="ghost"
                                                        className="justify-start gap-3 text-base text-[#292907] dark:text-[#ece9dd]"
                                                        onClick={() => router.push("/dashboard/settings")}
                                                    />
                                                }
                                            >
                                                <Settings className="h-4 w-4 text-[#b48425] dark:text-[#e5b85e]" strokeWidth={1.8} />
                                                {t("landing.nav.settings")}
                                            </SheetClose>
                                            <SheetClose
                                                render={
                                                    <Button
                                                        variant="ghost"
                                                        className="justify-start gap-3 text-base text-red-600 dark:text-red-400"
                                                        onClick={async () => { await logout(); router.push("/"); }}
                                                    />
                                                }
                                            >
                                                <LogOut className="h-4 w-4" strokeWidth={1.8} />
                                                {t("landing.nav.logout")}
                                            </SheetClose>
                                        </>
                                    ) : (
                                        <SheetClose
                                            render={
                                                <Button
                                                    className="mt-4 rounded-[40px] bg-[#282906] text-white hover:bg-[#282906]/90 cursor-pointer"
                                                    onClick={() => router.push("/login")}
                                                />
                                            }
                                        >
                                            {t("landing.nav.loginShort")}
                                        </SheetClose>
                                    )}
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </div>
                )}
            </div>
        </header>
    );
};