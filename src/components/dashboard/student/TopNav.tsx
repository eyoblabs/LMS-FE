"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { Search, Calendar, Bell } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { sidebarNavItems } from "@/data/data";
import Kenat from "kenat";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LangToggle } from "@/components/LangToggle";
import { useI18n } from "@/i18n";
import { TranslationKey } from "@/i18n/types";

const LEGACY_NAV_KEYS: Record<string, TranslationKey> = {
  "/dashboard": "studentNav.dashboard",
  "/dashboard/programs": "studentNav.myPrograms",
  "/dashboard/courses": "studentNav.myCourses",
  "/dashboard/assignments": "studentNav.assignments",
  "/dashboard/live": "studentNav.liveClasses",
  "/dashboard/community": "studentNav.groupCommunity",
};

export function TopNav() {
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const { t, language } = useI18n();

  const ethDate = useMemo(
    () =>
      new Kenat().format({
        lang: language === "am" ? "amharic" : "english",
        showWeekday: true,
      }),
    [language]
  );

  const userDropdownRef = useRef<HTMLDivElement>(null);
  const notifDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setShowUserDropdown(false);
      }
      if (notifDropdownRef.current && !notifDropdownRef.current.contains(event.target as Node)) {
        setShowNotifDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="flex h-[120px] items-center justify-between bg-background px-6 md:px-8 relative z-50 shrink-0 border-b border-border transition-colors duration-300">
      <div className="flex items-center gap-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 mr-4">
          <Image src="/icons/logo.svg" alt="logo" width={15} height={15} className="h-8 w-8 text-foreground" />
          <h1 className="font-bricolage text-2xl font-bold tracking-tight text-foreground hidden sm:block">
            Gubaye Bet
          </h1>
        </Link>

        <div className="flex flex-col gap-1 border-l border-border/50 pl-8 hidden md:flex">
          <h2 className="text-sm font-medium text-muted-foreground/60 mb-2">
            {t("studentNav.dashboard")} <span className="mx-1">/</span>{" "}
            <span className="text-foreground">{t("studentNav.myPrograms")}</span>
          </h2>
          <h1 className="font-bricolage text-3xl font-bold tracking-tight text-foreground">
            {t("studentHeader.goodMorning", { name: "Yonas" })}
          </h1>
          <div className="flex items-center gap-2 mt-1 text-sm font-medium text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{ethDate}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 h-11">
        <div className="relative hidden xl:flex w-[300px]">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder={t("studentHeader.searchAnything")}
            aria-label={t("studentHeader.searchAnything")}
            className="w-full bg-card border-transparent focus-visible:ring-brand-gold rounded-full h-11 pl-11 shadow-sm transition-shadow hover:shadow-md text-foreground"
          />
        </div>

        {/* Top Right Icons */}
        <div className="flex items-center gap-2 sm:ml-4">
          <Button variant="ghost" size="icon" aria-label={t("studentHeader.toggleMobileSearch")} className="xl:hidden h-11 w-11 rounded-full text-[#1C2033] hover:bg-black/5 dark:text-white dark:hover:bg-card/10">
            <Search className="h-5 w-5" />
          </Button>
          
          <div className="hidden sm:flex items-center gap-1">
            <LangToggle />
            <ThemeToggle />
          </div>

          {/* Notifications Dropdown Container */}
          <div className="relative" ref={notifDropdownRef}>
            <Button
              variant="ghost"
              size="icon"
              className={cn("h-11 w-11 rounded-full text-[#1C2033] hover:bg-black/5 relative", showNotifDropdown && "bg-black/5")}
              onClick={() => {
                setShowNotifDropdown(!showNotifDropdown);
                setShowUserDropdown(false);
              }}
              aria-label={t("studentHeader.notificationsLabel")}
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-red-600" />
            </Button>

            {showNotifDropdown && (
              <div className="absolute right-0 top-14 w-[320px] rounded-2xl border border-border bg-card shadow-xl py-4 flex flex-col z-50">
                <div className="px-4 pb-3 border-b border-border">
                  <h3 className="font-bold text-base text-foreground">
                    {t("studentNav.notifications")}
                  </h3>
                </div>
                <div className="flex flex-col items-center justify-center p-8 text-center gap-2">
                  <h4 className="font-bold text-lg text-foreground">
                    {t("studentHeader.notificationsEmptyTitle")}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {t("studentHeader.notificationsEmptyBody")}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Dropdown Container */}
          <div className="relative" ref={userDropdownRef}>
            <button
              className={cn("h-11 w-11 rounded-full overflow-hidden border-2 border-transparent transition-all focus:outline-none flex items-center justify-center bg-[#00266B] text-white font-bold text-lg", showUserDropdown && "ring-2 ring-brand-gold ring-offset-2")}
              onClick={() => {
                setShowUserDropdown(!showUserDropdown);
                setShowNotifDropdown(false);
              }}
              aria-label={t("studentHeader.openUserMenu")}
            >
              Y
            </button>

            {showUserDropdown && (
              <div className="absolute right-0 top-14 w-[280px] rounded-2xl border border-border bg-card shadow-xl py-2 flex flex-col z-50 max-h-[80vh] overflow-y-auto">
                <div className="flex flex-col px-4 py-3 border-b border-border mb-2 bg-muted mx-2 rounded-xl shrink-0">
                  <span className="text-sm font-bold text-foreground">Yonas Bekele</span>
                  <span className="text-xs text-muted-foreground">
                    {t("studentHeader.studentId", { id: "49201" })}
                  </span>
                </div>

                <nav className="flex flex-col">
                  {sidebarNavItems.map((item) => (
                    <Link key={item.name} href={item.href} className="px-5 py-2.5 text-sm font-medium text-foreground hover:bg-black/5 transition-colors flex items-center gap-3">
                      <Image src={item.icon} alt="" width={18} height={18} className="opacity-70" />
                      {t(LEGACY_NAV_KEYS[item.href] ?? "studentNav.dashboard")}
                    </Link>
                  ))}

                  <div className="my-2 h-px bg-border/50" />

                  <Link href="/dashboard/settings" className="px-5 py-2.5 text-sm font-medium text-foreground hover:bg-black/5 transition-colors">
                    {t("studentHeader.settingsLabel")}
                  </Link>
                  <button className="px-5 py-2.5 text-sm font-medium text-left text-foreground hover:bg-black/5 transition-colors">
                    {t("studentSidebar.logOut")}
                  </button>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
