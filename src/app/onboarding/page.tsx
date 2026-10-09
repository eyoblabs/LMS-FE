"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useWindowSize } from "react-use";
import { toast } from "sonner";
import { useAuthStore } from "@/stores/authStore";
import type { User as AppUser } from "@/types/types";
import {
  OnboardingProgressBar,
  OnboardingStep,
} from "@/components/OnboardingProgressBar";
import { LanguageStep } from "@/components/LanguageStep";
import { ProfileStep } from "@/components/ProfileStep";
import { PhoneStep } from "@/components/PhoneStep";
import { ReferralStep } from "@/components/ReferralStep";
import { InterestsStep } from "@/components/InterestsStep";
import { GoalsStep } from "@/components/GoalsStep";
import { CompleteStep } from "@/components/CompleteStep";
import { WelcomeStep } from "@/components/WelcomeStep";
import { EmailStep } from "@/components/EmailStep";
import { useI18n, type TranslationKey } from "@/i18n";
import { getHomePathForRole } from "@/lib/auth/roleRouting";
import { extractErrorMessage } from "@/lib/utils";

const stepCaptionKeys: Record<OnboardingStep, { title: TranslationKey; desc: TranslationKey }> = {
  welcome: { title: "studentOnboarding.captions.welcomeTitle", desc: "studentOnboarding.captions.welcomeDesc" },
  language: { title: "studentOnboarding.captions.languageTitle", desc: "studentOnboarding.captions.languageDesc" },
  profile: { title: "studentOnboarding.captions.profileTitle", desc: "studentOnboarding.captions.profileDesc" },
  email: { title: "studentOnboarding.captions.emailTitle", desc: "studentOnboarding.captions.emailDesc" },
  phone: { title: "studentOnboarding.captions.phoneTitle", desc: "studentOnboarding.captions.phoneDesc" },
  referral: { title: "studentOnboarding.captions.referralTitle", desc: "studentOnboarding.captions.referralDesc" },
  interests: { title: "studentOnboarding.captions.interestsTitle", desc: "studentOnboarding.captions.interestsDesc" },
  goals: { title: "studentOnboarding.captions.goalsTitle", desc: "studentOnboarding.captions.goalsDesc" },
  complete: { title: "studentOnboarding.captions.completeTitle", desc: "studentOnboarding.captions.completeDesc" },
};

interface UserProfile {
  languagePreference: "am" | "en";
  role: "student" | "teacher" | "admin" | null;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  referralSource: string;
  referralOther: string;
  interests: string[];
  learningGoals: string[];
  dailyTarget: number;
}

const isSyntheticEmail = (email?: string | null) => Boolean(email && email.includes("@phone.gubaye.org"));

const buildProfileFromUser = (user: AppUser | null): UserProfile => ({
  languagePreference:
    (user?.languagePreference as "am" | "en") ||
    (typeof window !== "undefined" && window.localStorage.getItem("gubaye-lang") === "am" ? "am" : "en"),
  role: user?.role === "teacher" || user?.role === "admin" ? user.role : "student",
  firstName: user?.name?.split(" ")[0] || "",
  lastName: user?.name?.split(" ").slice(1).join(" ") || "",
  phone: user?.phone || "",
  email: isSyntheticEmail(user?.email) ? "" : user?.email || "",
  referralSource: "",
  referralOther: "",
  interests: user?.interests || [],
  learningGoals: user?.learningGoals || [],
  dailyTarget: user?.dailyTarget || 30,
});

const allSteps: OnboardingStep[] = [
  "welcome",
  "language",
  "profile",
  "email",
  "phone",
  "referral",
  "interests",
  "goals",
  "complete",
];

export default function OnboardingPage() {
  const router = useRouter();
  const { width, height } = useWindowSize();
  const { updateProfile, fetchCurrentUser, user } = useAuthStore();
  const { setLanguage, t } = useI18n();

  const needsEmail = isSyntheticEmail(user?.email) || !user?.email;
  const needsPhone = !user?.phone;

  const activeSteps: OnboardingStep[] = [
    "welcome",
    "language",
    "profile",
    ...(needsEmail ? (["email"] as OnboardingStep[]) : needsPhone ? (["phone"] as OnboardingStep[]) : []),
    "referral",
    "interests",
    ...(user?.role === "teacher" ? [] : (["goals"] as OnboardingStep[])),
    "complete",
  ];

  const [step, setStep] = useState<OnboardingStep>(() => {
    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("onboarding_step") as OnboardingStep | null;
      if (saved && allSteps.includes(saved)) {
        if (saved === "phone" && !needsPhone && needsEmail) return "email";
        if (saved === "phone" && !needsPhone) return "referral";
        return saved;
      }
    }
    return "welcome";
  });
  const [profile, setProfile] = useState<UserProfile>(() => {
    let initial = buildProfileFromUser(user);
    if (typeof window !== "undefined") {
      const savedProfile = sessionStorage.getItem("onboarding_profile");
      if (savedProfile) {
        try {
          const parsed = JSON.parse(savedProfile);
          initial = {
            ...initial,
            ...parsed,
            phone: user?.phone || parsed.phone || "",
            email: isSyntheticEmail(user?.email) ? (parsed.email || "") : (user?.email || parsed.email || ""),
            learningGoals: parsed.learningGoals || [],
            interests: parsed.interests || [],
          };
        } catch { }
      }
    }
    return initial;
  });
  const [isLoading, setIsLoading] = useState(false);
  const currentStep: OnboardingStep =
    step === "phone" && !needsPhone && needsEmail
      ? "email"
      : step === "phone" && !needsPhone
        ? "referral"
        : step;

  useEffect(() => {
    sessionStorage.setItem("onboarding_step", currentStep);
    sessionStorage.setItem("onboarding_profile", JSON.stringify(profile));
  }, [currentStep, profile]);

  useEffect(() => {
    if (user?.isOnboardingComplete) {
      sessionStorage.removeItem("onboarding_step");
      sessionStorage.removeItem("onboarding_profile");
      router.replace(getHomePathForRole(user.role));
    }
  }, [router, user]);

  const toggleInterest = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      interests: prev.interests.includes(id)
        ? prev.interests.filter((i) => i !== id)
        : [...prev.interests, id],
    }));
  };

  const toggleLearningGoal = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      learningGoals: prev.learningGoals.includes(id)
        ? prev.learningGoals.filter((g) => g !== id)
        : [...prev.learningGoals, id],
    }));
  };

  const handleComplete = async () => {
    setIsLoading(true);
    try {
      const payload: Record<string, unknown> = {
        first_name: profile.firstName,
        last_name: profile.lastName,
        phone: profile.phone || user?.phone || undefined,
        referral_source: profile.referralSource || undefined,
        referral_other: profile.referralSource === "other" ? (profile.referralOther || "").trim() : undefined,
        interests: profile.interests,
        learning_goals: profile.learningGoals,
        daily_target: profile.dailyTarget,
        is_onboarding_complete: true,
        role: profile.role || "student",
        language_preference: profile.languagePreference,
      };
      if (profile.email && !profile.email.includes("@phone.gubaye.org")) {
        payload.email = profile.email.toLowerCase().trim();
      }
      setLanguage(profile.languagePreference);
      await updateProfile(payload);
      await fetchCurrentUser();
      await new Promise((resolve) => setTimeout(resolve, 200));

      const freshUser = useAuthStore.getState().user;
      if (!freshUser?.isOnboardingComplete) {
        throw new Error("Onboarding completion failed - flag not set on server");
      }

      try {
        await useAuthStore.getState().refreshSession();
      } catch (e) {
        console.warn("Token refresh failed:", e);
      }

      toast.success(t("studentOnboarding.page.completeToast"));
      sessionStorage.removeItem("onboarding_step");
      sessionStorage.removeItem("onboarding_profile");

      const targetRole = freshUser?.role || profile.role || user?.role;
      router.push(getHomePathForRole(targetRole || undefined));
    } catch (err: unknown) {
      const errMsg = extractErrorMessage(err, t("studentOnboarding.page.failedToast"));
      if (/email.*(?:already|registered|in use|unique)|(?:already|registered|in use|unique).*email/i.test(errMsg)) {
        toast.error(t("studentOnboarding.page.emailTakenToast"));
        setStep("email");
      } else if (/phone.*(?:already|registered|in use|unique)|(?:already|registered|in use|unique).*phone/i.test(errMsg)) {
        toast.error(t("studentOnboarding.page.phoneTakenToast"));
        setStep("phone");
      } else {
        toast.error(errMsg);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f0] dark:bg-[#12160d] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[20%] h-[140%] w-6.25 rotate-35 bg-linear-to-b from-transparent via-[#d9a441]/20 to-transparent blur-2xl" />
        <div className="absolute top-[-20%] right-[30%] h-[140%] w-37.5 rotate-[-25deg] bg-linear-to-b from-transparent via-[#d9a441]/15 to-transparent blur-[50px]" />
      </div>

      <OnboardingProgressBar step={currentStep} allSteps={activeSteps} />

      {currentStep === "complete" ? (
        <div className="w-full max-w-2xl mt-16 sm:mt-20 md:mt-24 z-10 transition-all duration-300">
          <CompleteStep
            role={profile.role}
            firstName={profile.firstName}
            lastName={profile.lastName}
            interestsCount={profile.interests.length}
            dailyTarget={profile.dailyTarget}
            isLoading={isLoading}
            windowWidth={width}
            windowHeight={height}
            onComplete={handleComplete}
          />
        </div>
      ) : (
        <div className="w-full max-w-4xl lg:max-w-5xl bg-white dark:bg-[#1E261A] rounded-2xl sm:rounded-3xl shadow-xl border border-[#ECE8DC] dark:border-[#2D3A26] overflow-hidden grid md:grid-cols-12 min-h-[560px] md:h-[620px] mt-16 sm:mt-20 md:mt-24 z-10 transition-all duration-300">
          {/* Left Column: Persistent Ethiopian Orthodox Sacred Art */}
          <div className="relative hidden md:block md:col-span-5 bg-[#1F2B1D] overflow-hidden select-none">
            <Image
              src="/assets/orthodox-welcome-hero-v2.jpg"
              alt={t("studentOnboarding.page.heroAlt")}
              fill
              priority
              sizes="(max-width: 1024px) 42vw, 440px"
              className="object-cover object-center brightness-[0.92] contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />

            {/* Top Badge: Ge'ez Sacred Header */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-[#D9A441]/40 text-[#F5E6BE] text-[11px] font-medium tracking-wide">
                <span className="text-[#D9A441] text-xs">✝</span>
                <span>በስመ አብ፣ ወወልድ፣ ወመንፈስ ቅዱስ፣ አሐዱ አምላክ። አሜን።</span>
              </div>
            </div>

            {/* Bottom Caption: Dynamically reflects active step */}
            <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-black/65 backdrop-blur-md border border-white/10 text-white space-y-1 transition-all duration-300">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#D9A441]">
                {t(stepCaptionKeys[currentStep].title)}
              </p>
              <p className="text-xs text-[#EAE8DD] leading-snug">
                {t(stepCaptionKeys[currentStep].desc)}
              </p>
            </div>
          </div>

          {/* Right Column: Step Content */}
          <div className="md:col-span-7 p-5 sm:p-7 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[85vh] md:max-h-[620px]">
            {currentStep === "welcome" && (
              <WelcomeStep
                userName={profile.firstName || user?.name || user?.email}
                onStart={() => setStep("language")}
              />
            )}

            {currentStep === "language" && (
              <LanguageStep
                selectedLanguage={profile.languagePreference}
                onSelectLanguage={(lang) => {
                  setProfile((prev) => ({ ...prev, languagePreference: lang }));
                  setLanguage(lang);
                  setStep("profile");
                }}
                onBack={() => setStep("welcome")}
              />
            )}

            {currentStep === "profile" && (
              <ProfileStep
                firstName={profile.firstName}
                lastName={profile.lastName}
                onChangeFirst={(v) => setProfile({ ...profile, firstName: v })}
                onChangeLast={(v) => setProfile({ ...profile, lastName: v })}
                onBack={() => setStep("language")}
                onNext={() => setStep(needsEmail ? "email" : needsPhone ? "phone" : "referral")}
              />
            )}

            {currentStep === "email" && (
              <EmailStep
                email={profile.email}
                onChangeEmail={(v) => setProfile({ ...profile, email: v })}
                onBack={() => setStep("profile")}
                onNext={() => setStep("referral")}
              />
            )}

            {currentStep === "phone" && (
              <PhoneStep
                phone={profile.phone}
                onChangePhone={(v) => setProfile({ ...profile, phone: v })}
                onBack={() => setStep("profile")}
                onNext={() => setStep("referral")}
              />
            )}

            {currentStep === "referral" && (
              <ReferralStep
                referralSource={profile.referralSource}
                otherText={profile.referralOther}
                onSelectSource={(src) => setProfile({ ...profile, referralSource: src })}
                onOtherTextChange={(val) => setProfile({ ...profile, referralOther: val })}
                onBack={() => setStep(needsEmail ? "email" : needsPhone ? "phone" : "profile")}
                onNext={() => setStep("interests")}
              />
            )}

            {currentStep === "interests" && (
              <InterestsStep
                role={profile.role}
                interests={profile.interests}
                onToggleInterest={toggleInterest}
                onBack={() => setStep("referral")}
                onNext={() => setStep(profile.role === "teacher" ? "complete" : "goals")}
              />
            )}

            {currentStep === "goals" && (
              <GoalsStep
                learningGoals={profile.learningGoals}
                dailyTarget={profile.dailyTarget}
                onToggleGoal={toggleLearningGoal}
                onChangeDailyTarget={(val) => setProfile({ ...profile, dailyTarget: val })}
                onBack={() => setStep("interests")}
                onNext={() => setStep("complete")}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}