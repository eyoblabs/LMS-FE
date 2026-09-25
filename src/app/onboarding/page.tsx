"use client";

import React, { useState, useEffect } from "react";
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
import { useI18n } from "@/i18n";
import { getHomePathForRole } from "@/lib/auth/roleRouting";
import { extractErrorMessage } from "@/lib/utils";

interface UserProfile {
  languagePreference: "am" | "en";
  role: "student" | "teacher" | "admin" | null;
  firstName: string;
  lastName: string;
  phone: string;
  referralSource: string;
  interests: string[];
  learningGoals: string[];
  dailyTarget: number;
}

const buildProfileFromUser = (user: AppUser | null): UserProfile => ({
  languagePreference:
    (user?.languagePreference as "am" | "en") ||
    (typeof window !== "undefined" && window.localStorage.getItem("gubaye-lang") === "am" ? "am" : "en"),
  role: user?.role === "teacher" || user?.role === "admin" ? user.role : "student",
  firstName: user?.name?.split(" ")[0] || "",
  lastName: user?.name?.split(" ").slice(1).join(" ") || "",
  phone: "",
  referralSource: "",
  interests: user?.interests || [],
  learningGoals: user?.learningGoals || [],
  dailyTarget: user?.dailyTarget || 30,
});

const allSteps: OnboardingStep[] = [
  "welcome",
  "language",
  "profile",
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
  const { setLanguage } = useI18n();
  const [step, setStep] = useState<OnboardingStep>(() => {
    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("onboarding_step") as OnboardingStep | null;
      if (saved && allSteps.includes(saved)) return saved;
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
            learningGoals: parsed.learningGoals || [],
            interests: parsed.interests || [],
          };
        } catch {}
      }
    }
    return initial;
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    sessionStorage.setItem("onboarding_step", step);
    sessionStorage.setItem("onboarding_profile", JSON.stringify(profile));
  }, [step, profile]);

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
      const payload = {
        first_name: profile.firstName,
        last_name: profile.lastName,
        phone: profile.phone || undefined,
        referral_source: profile.referralSource || undefined,
        interests: profile.interests,
        learning_goals: profile.learningGoals,
        daily_target: profile.dailyTarget,
        is_onboarding_complete: true,
        role: profile.role || "student",
        language_preference: profile.languagePreference,
      };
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

      toast.success("Onboarding complete!");
      sessionStorage.removeItem("onboarding_step");
      sessionStorage.removeItem("onboarding_profile");

      const targetRole = freshUser?.role || profile.role || user?.role;
      router.push(getHomePathForRole(targetRole || undefined));
    } catch (err: unknown) {
      const errMsg = extractErrorMessage(err, "Failed to complete onboarding. Please try again.");
      if (/phone.*already exists|unique.*phone/i.test(errMsg)) {
        toast.error("This phone number is already registered to another account. Please use a different phone or skip.");
        setStep("phone");
      } else {
        toast.error(errMsg);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f0] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[20%] h-[140%] w-6.25 rotate-35 bg-linear-to-b from-transparent via-[#d9a441]/20 to-transparent blur-2xl" />
        <div className="absolute top-[-20%] right-[30%] h-[140%] w-37.5 rotate-[-25deg] bg-linear-to-b from-transparent via-[#d9a441]/15 to-transparent blur-[50px]" />
      </div>

      <OnboardingProgressBar step={step} allSteps={allSteps} />

      <div className="w-full max-w-2xl mt-16 z-10">
        {step === "welcome" && (
          <WelcomeStep
            userName={profile.firstName || user?.name || user?.email}
            onStart={() => setStep("language")}
          />
        )}

        {step === "language" && (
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

        {step === "profile" && (
          <ProfileStep
            firstName={profile.firstName}
            lastName={profile.lastName}
            onChangeFirst={(v) => setProfile({ ...profile, firstName: v })}
            onChangeLast={(v) => setProfile({ ...profile, lastName: v })}
            onBack={() => setStep("language")}
            onNext={() => setStep("phone")}
          />
        )}

        {step === "phone" && (
          <PhoneStep
            phone={profile.phone}
            onChangePhone={(v) => setProfile({ ...profile, phone: v })}
            onBack={() => setStep("profile")}
            onNext={() => setStep("referral")}
          />
        )}

        {step === "referral" && (
          <ReferralStep
            referralSource={profile.referralSource}
            onSelectSource={(src) => setProfile({ ...profile, referralSource: src })}
            onBack={() => setStep("phone")}
            onNext={() => setStep("interests")}
          />
        )}

        {step === "interests" && (
          <InterestsStep
            role={profile.role}
            interests={profile.interests}
            onToggleInterest={toggleInterest}
            onBack={() => setStep("referral")}
            onNext={() => setStep(profile.role === "teacher" ? "complete" : "goals")}
          />
        )}

        {step === "goals" && (
          <GoalsStep
            learningGoals={profile.learningGoals}
            dailyTarget={profile.dailyTarget}
            onToggleGoal={toggleLearningGoal}
            onChangeDailyTarget={(val) => setProfile({ ...profile, dailyTarget: val })}
            onBack={() => setStep("interests")}
            onNext={() => setStep("complete")}
          />
        )}

        {step === "complete" && (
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
        )}
      </div>
    </div>
  );
}